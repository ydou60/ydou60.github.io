/* Décodage logiciel du son (Dolby AC-3 / E-AC-3, DTS, TrueHD, MP2…) pour Luva Player.
   Utilise FFmpeg (LGPL 2.1). Sortie toujours en stéréo 16 bits. */
#include <jni.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <libavcodec/avcodec.h>
#include <libavutil/channel_layout.h>
#include <libavutil/log.h>
#define F(R,C,N) JNIEXPORT R JNICALL Java_com_google_android_exoplayer2_ext_ffmpeg_##C##_##N
typedef struct { AVCodecContext *c; AVFrame *f; AVPacket *p; float gain; } Son;
static void quiet(void *a, int b, const char *c, va_list d) { }

static Son *mk(const AVCodec *k, const uint8_t *x, int n) {
  Son *s = calloc(1, sizeof *s); if (!s) return 0;
  s->c = avcodec_alloc_context3(k); s->f = av_frame_alloc(); s->p = av_packet_alloc();
  if (!s->c || !s->f || !s->p) goto ko;
  s->c->request_channel_layout = AV_CH_LAYOUT_STEREO; s->c->thread_count = 1;
  if (n > 0) { s->c->extradata = av_mallocz(n + AV_INPUT_BUFFER_PADDING_SIZE); if (!s->c->extradata) goto ko; memcpy(s->c->extradata, x, n); s->c->extradata_size = n; }
  if (avcodec_open2(s->c, k, 0) >= 0) return s;
ko: avcodec_free_context(&s->c); av_frame_free(&s->f); av_packet_free(&s->p); free(s); return 0;
}
static void rm(Son *s) { if (s) { avcodec_free_context(&s->c); av_frame_free(&s->f); av_packet_free(&s->p); free(s); } }

static inline float smp(const AVFrame *f, int pl, int ch, int n, int i) {
  const uint8_t *d = pl ? f->extended_data[ch] : f->extended_data[0]; int k = pl ? i : i * n + ch;
  switch (f->format) {
    case AV_SAMPLE_FMT_FLT: case AV_SAMPLE_FMT_FLTP: return ((const float *) d)[k];
    case AV_SAMPLE_FMT_S16: case AV_SAMPLE_FMT_S16P: return ((const int16_t *) d)[k] / 32768.f;
    case AV_SAMPLE_FMT_S32: case AV_SAMPLE_FMT_S32P: return ((const int32_t *) d)[k] / 2147483648.f;
    case AV_SAMPLE_FMT_DBL: case AV_SAMPLE_FMT_DBLP: return (float) ((const double *) d)[k];
    case AV_SAMPLE_FMT_U8: case AV_SAMPLE_FMT_U8P: return (d[k] - 128) / 128.f;
  } return 0;
}

int son_decode(Son *s, const uint8_t *in, int len, int16_t *out, int cap) {
  uint8_t *b = av_malloc(len + AV_INPUT_BUFFER_PADDING_SIZE); int tot = 0; if (!b) return -1;
  memcpy(b, in, len); memset(b + len, 0, AV_INPUT_BUFFER_PADDING_SIZE); s->p->data = b; s->p->size = len;
  int r = avcodec_send_packet(s->c, s->p); s->p->data = 0; s->p->size = 0;
  if (r >= 0) while (avcodec_receive_frame(s->c, s->f) >= 0) {
    AVFrame *f = s->f; int n = f->channels, pl = av_sample_fmt_is_planar(f->format), c, i; uint64_t lay = f->channel_layout;
    if (av_popcount64(lay) != n) lay = av_get_default_channel_layout(n);
    float L[32] = {0}, R[32] = {0}, sl = 0, sr = 0; if (n > 32) n = 32;
    for (c = 0; c < n; c++) { uint64_t id = lay ? av_channel_layout_extract_channel(lay, c) : (c ? AV_CH_FRONT_RIGHT : AV_CH_FRONT_LEFT); float l = .7f, q = .7f;
      if (n == 1) l = q = 1; else if (id == AV_CH_FRONT_LEFT) { l = 1; q = 0; } else if (id == AV_CH_FRONT_RIGHT) { l = 0; q = 1; } else if (id == AV_CH_FRONT_CENTER) l = q = .85f; else if (id == AV_CH_LOW_FREQUENCY) l = q = .25f;
      else if (id & (AV_CH_BACK_LEFT | AV_CH_SIDE_LEFT | AV_CH_FRONT_LEFT_OF_CENTER | AV_CH_WIDE_LEFT)) { l = .6f; q = 0; } else if (id & (AV_CH_BACK_RIGHT | AV_CH_SIDE_RIGHT | AV_CH_FRONT_RIGHT_OF_CENTER | AV_CH_WIDE_RIGHT)) { l = 0; q = .6f; }
      L[c] = l; R[c] = q; sl += l; sr += q; }
    /* limiteur doux : le volume baisse juste ce qu'il faut quand les voies s'additionnent, puis remonte */
    if (s->gain <= 0) s->gain = 1; if ((tot + f->nb_samples) * 4 > cap) break;
    float pk = 0; for (i = 0; i < f->nb_samples; i++) { float l = 0, q = 0; for (c = 0; c < n; c++) { float v = smp(f, pl, c, n, i); l += L[c] * v; q += R[c] * v; } l = fabsf(l); q = fabsf(q); if (l > pk) pk = l; if (q > pk) pk = q; }
    if (s->c->codec_id == AV_CODEC_ID_AC3 || s->c->codec_id == AV_CODEC_ID_EAC3 || s->c->codec_id == AV_CODEC_ID_DTS) { for (c = 0; c < n; c++) { L[c] *= 1.5f; R[c] *= 1.5f; } pk *= 1.5f; } /* le Dolby est enregistré plus bas */
    float g0 = s->gain, want = pk > .98f ? .98f / pk : 1.f, g1 = want < g0 ? want : g0 + (want - g0) * .06f; if (g1 < g0) g0 = g1;
    for (i = 0; i < f->nb_samples; i++) { float l = 0, q = 0, g = g0 + (g1 - g0) * i / f->nb_samples; for (c = 0; c < n; c++) { float v = smp(f, pl, c, n, i); l += L[c] * v; q += R[c] * v; }
      l *= g * 32767; q *= g * 32767; *out++ = l > 32767 ? 32767 : l < -32768 ? -32768 : (int16_t) l; *out++ = q > 32767 ? 32767 : q < -32768 ? -32768 : (int16_t) q; }
    s->gain = g1; tot += f->nb_samples;
  }
  av_free(b); return tot * 4; /* paquet abîmé : on continue sans arrêter le film */
}

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM *vm, void *r) { av_log_set_callback(quiet); return JNI_VERSION_1_6; }
F(jstring, FfmpegLibrary, ffmpegGetVersion)(JNIEnv *e, jclass t) { return (*e)->NewStringUTF(e, LIBAVCODEC_IDENT); }
static const AVCodec *by(JNIEnv *e, jstring n) { if (!n) return 0; const char *s = (*e)->GetStringUTFChars(e, n, 0); const AVCodec *k = avcodec_find_decoder_by_name(s); (*e)->ReleaseStringUTFChars(e, n, s); return k; }
F(jboolean, FfmpegLibrary, ffmpegHasDecoder)(JNIEnv *e, jclass t, jstring n) { return by(e, n) != 0; }
static Son *mkj(JNIEnv *e, const AVCodec *k, jbyteArray x) { int n = x ? (*e)->GetArrayLength(e, x) : 0; jbyte *b = n ? (*e)->GetByteArrayElements(e, x, 0) : 0; Son *s = mk(k, (uint8_t *) b, n); if (b) (*e)->ReleaseByteArrayElements(e, x, b, JNI_ABORT); return s; }
F(jlong, FfmpegDecoder, ffmpegInitialize)(JNIEnv *e, jobject t, jstring n, jbyteArray x, jboolean fl) { const AVCodec *k = by(e, n); return k ? (jlong) (intptr_t) mkj(e, k, x) : 0; }
F(jint, FfmpegDecoder, ffmpegDecode)(JNIEnv *e, jobject t, jlong h, jobject in, jint n, jobject out, jint cap) { if (!h || !in || !out || n < 0) return -1; return son_decode((Son *) (intptr_t) h, (*e)->GetDirectBufferAddress(e, in), n, (*e)->GetDirectBufferAddress(e, out), cap); }
F(jint, FfmpegDecoder, ffmpegGetChannelCount)(JNIEnv *e, jobject t, jlong h) { return 2; }
F(jint, FfmpegDecoder, ffmpegGetSampleRate)(JNIEnv *e, jobject t, jlong h) { return h ? ((Son *) (intptr_t) h)->c->sample_rate : -1; }
F(jlong, FfmpegDecoder, ffmpegReset)(JNIEnv *e, jobject t, jlong h, jbyteArray x) { Son *s = (Son *) (intptr_t) h; if (!s) return 0; if (s->c->codec_id == AV_CODEC_ID_TRUEHD) { const AVCodec *k = s->c->codec; rm(s); return (jlong) (intptr_t) mkj(e, k, x); } avcodec_flush_buffers(s->c); return h; }
F(void, FfmpegDecoder, ffmpegRelease)(JNIEnv *e, jobject t, jlong h) { rm((Son *) (intptr_t) h); }

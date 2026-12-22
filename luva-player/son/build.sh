#!/bin/bash
# Construit libson.so pour chaque type d'appareil. FF = sources FFmpeg n4.4, INC = en-têtes C, JNI = en-têtes jni.h
set -e; FF=${FF:-/tmp/ff}; INC=${INC:-/tmp/zig/z/ziglang/lib/libc/include}; JNI=${JNI:-$(dirname $(dirname $(readlink -f $(which javac))))/include}; H=$(cd $(dirname $0); pwd)
DEC=ac3,eac3,dca,truehd,mlp,mp2float,mp3float,flac,vorbis,alac
ZIG=${ZIG:-/tmp/zig/z/ziglang/zig}
one(){ ABI=$1 T=$2 A=$3 M=$4 Z=$5; shift 5; export ZIG ZT=$Z; W=/tmp/son/$ABI; rm -rf $W; mkdir -p $W/inc $H/lib/$ABI; cd $W
  printf '#ifndef C_H\n#endif\n' > inc/c.h; cp $JNI/jni.h inc/; cat > inc/jni_md.h <<'J'
#define JNIEXPORT __attribute__((visibility("default")))
#define JNIIMPORT
#define JNICALL
typedef int jint; typedef long long jlong; typedef signed char jbyte;
J
  C="--target=$T -nostdlibinc -isystem $INC/$M -isystem $INC/generic-musl -isystem $INC/$A-linux-any -isystem $INC/any-linux-any -fPIC -O2 -fvisibility=hidden -ffunction-sections -fdata-sections -fno-stack-protector -D_GNU_SOURCE $*"
  $FF/configure --enable-cross-compile --target-os=linux --arch=$A --cc="clang" --ld="$H/ldz.sh" --ar=llvm-ar --ranlib=llvm-ranlib --nm=llvm-nm --strip=llvm-strip --extra-cflags="$C" --disable-everything --disable-programs --disable-doc --disable-avformat --disable-avdevice --disable-avfilter --disable-swscale --disable-swresample --disable-postproc --disable-network --disable-pthreads --disable-asm --disable-iconv --disable-zlib --disable-debug --enable-small --enable-pic --enable-static --disable-shared --enable-decoder=$DEC > conf.log 2>&1 || { tail -n 5 conf.log; tail -n 25 ffbuild/config.log; exit 1; }
  make -j3 libavcodec/libavcodec.a libavutil/libavutil.a > make.log 2>&1 || { grep -m8 error make.log; exit 1; }
  clang $C -Iinc -I. -I$FF -c $H/son.c -o son.o; clang $C -c $H/compat.c -o compat.o
  # fonctions de calcul du compilateur (divisions 64 bits…)
  echo 'int main(void){return 0;}' > z.c; ZIG_GLOBAL_CACHE_DIR=$W/zc ZIG_LOCAL_CACHE_DIR=$W/zc $ZIG cc -shared -fPIC -target $Z z.c -o z.out; RT=$(find $W/zc -name '*compiler_rt*.a' -o -name '*compiler_rt*.o' | head -1)
  # libc.so et libm.so du téléphone sont liées à l'exécution
  for l in c m; do echo > e.c; clang --target=$T -fPIC -c e.c -o e.o; ld.lld -shared -soname lib$l.so -o lib$l.so e.o; done
  ld.lld -shared -Bsymbolic --exclude-libs ALL -soname libson.so --gc-sections -s -z now -z relro -z noexecstack -z max-page-size=16384 --hash-style=both --unresolved-symbols=ignore-all --no-as-needed -o $H/lib/$ABI/libson.so son.o compat.o libavcodec/libavcodec.a libavutil/libavutil.a $RT -L. -lc -lm
  echo "$ABI $(stat -c %s $H/lib/$ABI/libson.so) octets ; symboles attendus du téléphone :"; llvm-nm -D --undefined-only $H/lib/$ABI/libson.so | awk '{print $2}' | tr '\n' ' '; echo; }
[ -n "$1" ] && ONLY=$1
for x in "armeabi-v7a armv7a-linux-androideabi21 arm arm-linux-musl arm-linux-musleabi -mfpu=vfpv3-d16 -mfloat-abi=softfp" "arm64-v8a aarch64-linux-android21 aarch64 aarch64-linux-musl aarch64-linux-musl" "x86 i686-linux-android21 x86 x86-linux-musl x86-linux-musl -mstackrealign" "x86_64 x86_64-linux-android21 x86 x86_64-linux-musl x86_64-linux-musl"; do [ -z "$ONLY" ] || [ "${x%% *}" = "$ONLY" ] && one $x; done

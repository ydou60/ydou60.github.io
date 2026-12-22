/* petites différences entre les en-têtes utilisés et la bibliothèque C d'Android ; les fonctions de date ne servent pas au décodage */
#include <stdint.h>
extern int *__errno(void); int *__errno_location(void) { return __errno(); }
void *stderr = 0; void *stdout = 0;
double sin(double); double cos(double); float sinf(float); float cosf(float);
__attribute__((noinline, optnone)) void sincos(double x, double *s, double *c) { *s = sin(x); *c = cos(x); }
__attribute__((noinline, optnone)) void sincosf(float x, float *s, float *c) { *s = (float) sin(x); *c = (float) cos(x); }
int __gettimeofday_time64(void *a, void *b) { return -1; }
void *__gmtime64_r(const void *a, void *b) { return 0; }
void *__localtime64_r(const void *a, void *b) { return 0; }
long long __mktime64(void *a) { return -1; }

#!/bin/bash
# éditeur de liens pour les essais de configure : ZIG et cible en variables
a=(); for x in "$@"; do case "$x" in -m*|-Wl,--as-needed|-Wl,-z,*|-Wl,--warn*|-Wl,-rpath*) ;; *) a+=("$x");; esac; done
exec "$ZIG" cc -target "$ZT" "${a[@]}"

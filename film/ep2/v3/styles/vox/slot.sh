#!/bin/sh
# ./slot.sh <command...>: run a full render holding one of 2 machine-wide render slots (mkdir locks next to this file).
# Waits while both are taken. A slot dir older than 90 min with no render.py running is stale: rmdir it.
D=$(cd "$(dirname "$0")" && pwd)
while :; do
  for i in 1 2; do
    if mkdir "$D/.slot$i" 2>/dev/null; then
      trap "rmdir '$D/.slot$i' 2>/dev/null" EXIT INT TERM
      "$@"; rc=$?; exit $rc
    fi
  done
  sleep 20
done

#!/bin/sh
cd "$(dirname "$0")" || exit 1
url=http://127.0.0.1:4187
ready() {
  curl -fs --max-time 2 "$url/status" | grep -Eq '"local": *true' && curl -fs --max-time 4 "$url/" | grep -q '灵犀 · Souluna'
}
if ready; then open "$url/"; exit; fi
echo '正在启动灵犀本机 AI，请保持这个窗口打开。'
./start-local.command &
pid=$!
for i in $(seq 1 45); do
  if ready; then open "$url/"; wait "$pid"; exit; fi
  kill -0 "$pid" 2>/dev/null || break
  sleep 1
done
echo '本机 AI 暂未启动，先打开离线版。'
open "$PWD/index.html"
wait "$pid"

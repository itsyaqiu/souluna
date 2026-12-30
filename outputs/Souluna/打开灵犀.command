#!/bin/sh
cd "$(dirname "$0")" || exit 1
url=http://127.0.0.1:4187
ready() {
  curl -fs --max-time 2 "$url/status" | grep -Eq '"local": *true' && curl -fs --max-time 4 "$url/" | grep -q '灵犀 · Souluna'
}
# An older copy may still be running. It keeps its old code until it is restarted.
current() { curl -fs --max-time 2 "$url/status" | grep -Eq '"reading": *true.*"stale": *false'; }
if ready; then
  if current; then open "$url/"; exit; fi
  old=$(lsof -nP -tiTCP:4187 -sTCP:LISTEN | head -1)
  # Only stop Souluna's own server, never another program on this port.
  if [ -n "$old" ] && ps -o command= -p "$old" | grep -q 'model/serve.py'; then
    echo '灵犀有更新，正在换上新版。'
    kill "$old"
    for i in 1 2 3 4 5 6 7 8 9 10; do kill -0 "$old" 2>/dev/null || break; sleep 1; done
  fi
fi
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

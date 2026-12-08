#!/bin/bash
# Rebuild the static export and restart the local preview server.
# The preview server must be stopped first: on Windows the running http.server
# keeps a handle on out/ and next build fails with EBUSY: rmdir 'out'.
set -u
cd "$(dirname "$0")"
ROOT="$(pwd -W 2>/dev/null || pwd)"

for p in $(netstat -ano | grep "0.0.0.0:8123" | awk '{print $5}' | sort -u); do
  taskkill //PID "$p" //F >/dev/null 2>&1
done
sleep 1

npx next build > build.log 2>&1
code=$?
perl -pe 's/\e\[[0-9;?]*[a-zA-Z]//g' build.log | tr '\r' '\n' | grep -v '^[[:space:]]*$' | tail -3
if [ "$code" -ne 0 ]; then
  echo "BUILD FAILED ($code)"
  exit "$code"
fi

# Detach through PowerShell so the server survives the parent shell exiting.
powershell -NoProfile -Command "Start-Process -FilePath 'python' -ArgumentList '-m','http.server','8123' -WorkingDirectory '$ROOT\\out' -WindowStyle Hidden"
sleep 2
curl -s -o /dev/null -w "serving http://127.0.0.1:8123/ -> %{http_code}\n" http://127.0.0.1:8123/

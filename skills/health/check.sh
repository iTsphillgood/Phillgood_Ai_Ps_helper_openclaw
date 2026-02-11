#!/usr/bin/env bash
set -e

echo "System Health Check"
echo "==================="
echo "Date: $(date)"
echo ""

echo "Load Average:"
uptime
echo ""

echo "Memory Usage:"
if command -v free >/dev/null; then
  free -h
else
  # Fallback for macos/other
  if command -v vm_stat >/dev/null; then
    vm_stat
  else
    echo "Memory stats unavailable"
  fi
fi
echo ""

echo "Disk Usage:"
df -h
echo ""

echo "Zombie Processes:"
if command -v ps >/dev/null; then
  ZOMBIES=$(ps aux | awk '{ print $8 }' | grep -c Z || true)
  echo "Count: $ZOMBIES"
  if [ "$ZOMBIES" -gt 0 ]; then
    ps aux | awk '$8=="Z" { print $0 }'
  fi
else
  echo "ps command not found"
fi

#!/bin/bash

echo "=== System Health Check ==="
echo "Date: $(date)"
echo ""

echo "--- Disk Usage ---"
df -h | grep -vE '^map|^devfs|^ctfs|^proc|^tmpfs|^none' | head -n 10
echo ""

echo "--- Memory Usage ---"
if command -v free > /dev/null; then
    free -m
elif command -v vm_stat > /dev/null; then
    vm_stat
else
    echo "Memory check skipped (free/vm_stat not found)"
fi
echo ""

echo "--- Load Average ---"
uptime
echo ""

echo "--- Zombie Processes ---"
ZOMBIES=$(ps aux | awk '{print $8}' | grep -c 'Z')
echo "Count: $ZOMBIES"
if [ "$ZOMBIES" -gt 0 ]; then
    echo "WARNING: Zombie processes detected!"
    ps aux | grep 'Z' | head -n 5
fi
echo ""

echo "--- Node Processes ---"
pgrep -fl node || echo "No node processes found."
echo ""

echo "=== End Check ==="

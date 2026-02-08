#!/bin/bash
echo "=== System Health Check ==="
echo ""
echo "--- Disk Usage ---"
df -h
echo ""
echo "--- Memory Usage ---"
free -m
echo ""
echo "--- Load Average ---"
uptime
echo ""
echo "--- Zombie Processes ---"
ZOMBIES=$(ps aux | awk '{print $8 " " $2}' | grep -w Z)
if [ -z "$ZOMBIES" ]; then
  echo "No zombie processes found."
else
  echo "Zombie processes found:"
  echo "$ZOMBIES"
fi

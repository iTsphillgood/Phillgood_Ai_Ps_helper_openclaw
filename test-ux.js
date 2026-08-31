function formatCost(n, decimals = 2) {
  return `$${n.toFixed(decimals)}`;
}

console.log(formatCost(0));
console.log(formatCost(10.5));

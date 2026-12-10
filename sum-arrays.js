function sum (numbers) {
  let total = 0;
  for (const n in numbers) {
    total += numbers[n];
  }
  return total;
}
let count = 0;
const MIN = 0;

export function increment() {
  count += 1;
  return count;
}

export function decrement() {
  count = Math.max(MIN, count - 1);
  return count;
}

export function getValue() {
  return count;
}

import add from '../src/calculator.js';

test('Adding two numbers', () => {
  expect(add(1, 2)).toBe(3);
});
// Educational Luhn checksum demonstration.
// Uses a fictional four-digit practice sequence.

const digits = [1, 2, 3, 0];

const transformed = digits.map((digit, index) => {
  if (index % 2 === 0) {
    const doubled = digit * 2;
    return doubled > 9 ? doubled - 9 : doubled;
  }
  return digit;
});

const sum = transformed.reduce((a, b) => a + b, 0);

console.log("Original digits:", digits);
console.log("Transformed digits:", transformed);
console.log("Sum:", sum);
console.log("Checksum passes:", sum % 10 === 0);

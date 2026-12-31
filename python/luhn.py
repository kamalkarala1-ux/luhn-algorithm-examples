# Educational Luhn checksum demonstration
# Fictional four-digit practice sequence

digits = [1, 2, 3, 0]
transformed = []

for index, digit in enumerate(digits):
    if index % 2 == 0:
        digit *= 2
        if digit > 9:
            digit -= 9
    transformed.append(digit)

total = sum(transformed)

print("Original digits:", digits)
print("Transformed digits:", transformed)
print("Sum:", total)
print("Checksum passes:", total % 10 == 0)

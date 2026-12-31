class Solution:
    def pascalValue(self, r: int, c: int) -> int:
        n, k = r - 1, min(c - 1, r - c)  # C(n, k) = C(n, n - k).
        value = 1
        for i in range(k):
            value = value * (n - i) // (i + 1)  # Stays exact: value is C(n, i + 1).
        return value

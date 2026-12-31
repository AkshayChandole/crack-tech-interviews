class Solution:
    def generate(self, numRows: int) -> list[list[int]]:
        def binomial(r: int, c: int) -> int:
            # C(r, c) = product of (r - i) / (i + 1); each partial result is an integer.
            value = 1
            for i in range(c):
                value = value * (r - i) // (i + 1)
            return value

        return [[binomial(r, c) for c in range(r + 1)] for r in range(numRows)]

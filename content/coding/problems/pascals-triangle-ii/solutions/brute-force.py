class Solution:
    def getRow(self, rowIndex: int) -> list[int]:
        triangle = [[1]]
        for r in range(1, rowIndex + 1):
            prev = triangle[-1]
            triangle.append([1] + [prev[c - 1] + prev[c] for c in range(1, r)] + [1])
        return triangle[-1]

class Solution:
    def setZeroes(self, matrix: list[list[int]]) -> None:
        m, n = len(matrix), len(matrix[0])
        original = [row[:] for row in matrix]  # Read zeros from the untouched copy.
        for i in range(m):
            for j in range(n):
                if original[i][j] != 0:
                    continue
                for c in range(n):
                    matrix[i][c] = 0
                for r in range(m):
                    matrix[r][j] = 0

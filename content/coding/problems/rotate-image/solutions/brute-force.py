class Solution:
    def rotate(self, matrix: list[list[int]]) -> None:
        n = len(matrix)
        rotated = [[0] * n for _ in range(n)]
        for i in range(n):
            for j in range(n):
                rotated[j][n - 1 - i] = matrix[i][j]
        matrix[:] = rotated  # Change the caller's matrix, not a local name.

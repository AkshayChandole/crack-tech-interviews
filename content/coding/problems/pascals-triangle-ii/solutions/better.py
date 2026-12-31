class Solution:
    def getRow(self, rowIndex: int) -> list[int]:
        row = [1]
        for r in range(1, rowIndex + 1):
            row.append(1)
            # Right to left, so row[c - 1] still holds the previous row's value.
            for c in range(r - 1, 0, -1):
                row[c] += row[c - 1]
        return row

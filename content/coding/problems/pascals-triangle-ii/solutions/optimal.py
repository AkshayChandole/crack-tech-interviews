class Solution:
    def getRow(self, rowIndex: int) -> list[int]:
        row = [1]
        value = 1
        for c in range(1, rowIndex + 1):
            value = value * (rowIndex - c + 1) // c  # Multiply first: exact division.
            row.append(value)
        return row

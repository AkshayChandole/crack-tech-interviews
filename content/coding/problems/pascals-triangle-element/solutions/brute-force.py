class Solution:
    def pascalValue(self, r: int, c: int) -> int:
        row = [1]
        for i in range(1, r):
            row.append(1)
            for j in range(i - 1, 0, -1):
                row[j] += row[j - 1]
        return row[c - 1]

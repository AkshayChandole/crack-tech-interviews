class Solution:
    def sortedIntersection(self, a: list[int], b: list[int]) -> list[int]:
        result = []
        i = j = 0
        while i < len(a) and j < len(b):
            if a[i] < b[j]:
                i += 1  # a[i] has no partner left in b.
            elif a[i] > b[j]:
                j += 1
            else:
                result.append(a[i])
                i += 1
                j += 1
        return result

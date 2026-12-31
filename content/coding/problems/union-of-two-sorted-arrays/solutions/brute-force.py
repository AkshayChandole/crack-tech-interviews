class Solution:
    def sortedUnion(self, a: list[int], b: list[int]) -> list[int]:
        return sorted(set(a) | set(b))

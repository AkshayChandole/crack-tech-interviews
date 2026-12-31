class Solution:
    def sortedUnion(self, a: list[int], b: list[int]) -> list[int]:
        result: list[int] = []

        def add(x: int) -> None:
            # The output is sorted, so a duplicate always matches the last value.
            if not result or result[-1] != x:
                result.append(x)

        i = j = 0
        while i < len(a) and j < len(b):
            if a[i] <= b[j]:
                add(a[i])
                i += 1
            else:
                add(b[j])
                j += 1
        for x in a[i:]:
            add(x)
        for x in b[j:]:
            add(x)
        return result

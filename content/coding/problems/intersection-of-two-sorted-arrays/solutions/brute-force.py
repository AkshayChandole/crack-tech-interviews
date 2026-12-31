class Solution:
    def sortedIntersection(self, a: list[int], b: list[int]) -> list[int]:
        used = [False] * len(b)
        result = []
        for x in a:
            for j, y in enumerate(b):
                if not used[j] and y == x:
                    used[j] = True  # Each element of b matches once.
                    result.append(x)
                    break
                if y > x:
                    break  # Sorted: no match further right.
        return result

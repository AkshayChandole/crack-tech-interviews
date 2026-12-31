from itertools import permutations


class Solution:
    def nextPermutation(self, nums: list[int]) -> None:
        # Every distinct permutation, in lexicographic order.
        ordered = sorted(set(permutations(nums)))
        k = ordered.index(tuple(nums))
        nums[:] = ordered[(k + 1) % len(ordered)]  # Wrap around after the last.

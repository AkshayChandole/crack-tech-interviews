import random


class Solution:
    def quickSort(self, nums: list[int]) -> None:
        def partition(lo: int, hi: int) -> int:
            r = random.randint(lo, hi)
            nums[r], nums[hi] = nums[hi], nums[r]  # Random pivot, parked at the end.
            pivot, store = nums[hi], lo
            for i in range(lo, hi):
                if nums[i] < pivot:
                    nums[i], nums[store] = nums[store], nums[i]
                    store += 1
            nums[store], nums[hi] = nums[hi], nums[store]  # Pivot into its final position.
            return store

        def quick_sort(lo: int, hi: int) -> None:
            if lo >= hi:
                return
            p = partition(lo, hi)
            quick_sort(lo, p - 1)  # The pivot at p is already in place.
            quick_sort(p + 1, hi)

        quick_sort(0, len(nums) - 1)

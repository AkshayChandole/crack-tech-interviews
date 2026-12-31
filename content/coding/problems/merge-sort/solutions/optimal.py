class Solution:
    def sortArray(self, nums: list[int]) -> list[int]:
        buffer = [0] * len(nums)  # One buffer, reused by every merge.

        def merge_sort(lo: int, hi: int) -> None:
            if lo >= hi:
                return  # One element is already sorted.
            mid = (lo + hi) // 2
            merge_sort(lo, mid)
            merge_sort(mid + 1, hi)

            i, j, k = lo, mid + 1, lo
            while i <= mid and j <= hi:
                if nums[i] <= nums[j]:  # <=: equal values keep their order.
                    buffer[k] = nums[i]
                    i += 1
                else:
                    buffer[k] = nums[j]
                    j += 1
                k += 1
            while i <= mid:
                buffer[k] = nums[i]
                i, k = i + 1, k + 1
            while j <= hi:
                buffer[k] = nums[j]
                j, k = j + 1, k + 1
            nums[lo : hi + 1] = buffer[lo : hi + 1]

        merge_sort(0, len(nums) - 1)
        return nums

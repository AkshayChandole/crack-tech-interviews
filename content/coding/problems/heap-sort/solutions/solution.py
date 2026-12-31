class Solution:
    def heapSort(self, nums: list[int]) -> None:
        def sift_down(i: int, size: int) -> None:
            # Pushes nums[i] down until both children are no larger; heap is [0, size).
            while 2 * i + 1 < size:
                child = 2 * i + 1
                if child + 1 < size and nums[child + 1] > nums[child]:
                    child += 1  # Larger child.
                if nums[child] <= nums[i]:
                    break
                nums[i], nums[child] = nums[child], nums[i]
                i = child

        n = len(nums)
        # Build a max-heap from the last internal node up to the root.
        for i in range(n // 2 - 1, -1, -1):
            sift_down(i, n)
        # Move the maximum to the end, then repair the smaller heap.
        for end in range(n - 1, 0, -1):
            nums[0], nums[end] = nums[end], nums[0]
            sift_down(0, end)

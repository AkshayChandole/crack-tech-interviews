class Solution:
    def merge(self, nums1: list[int], m: int, nums2: list[int], n: int) -> None:
        first = nums1[:m]
        i = j = k = 0
        while i < m and j < n:
            if first[i] <= nums2[j]:
                nums1[k] = first[i]
                i += 1
            else:
                nums1[k] = nums2[j]
                j += 1
            k += 1
        nums1[k:] = first[i:] + nums2[j:]

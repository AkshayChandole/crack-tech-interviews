class Solution:
    def reversePairs(self, nums: list[int]) -> int:
        def sort_and_count(a: list[int]) -> tuple[list[int], int]:
            if len(a) <= 1:
                return a, 0
            mid = len(a) // 2
            left, left_count = sort_and_count(a[:mid])
            right, right_count = sort_and_count(a[mid:])
            count = left_count + right_count

            # Count crossing pairs before merging; j only moves forward.
            j = 0
            for x in left:
                while j < len(right) and x > 2 * right[j]:
                    j += 1
                count += j

            # Standard merge.
            merged, i, j = [], 0, 0
            while i < len(left) and j < len(right):
                if left[i] <= right[j]:
                    merged.append(left[i])
                    i += 1
                else:
                    merged.append(right[j])
                    j += 1
            merged += left[i:] + right[j:]
            return merged, count

        return sort_and_count(nums)[1]

class Solution:
    def countInversions(self, nums: list[int]) -> int:
        def sort_and_count(a: list[int]) -> tuple[list[int], int]:
            if len(a) <= 1:
                return a, 0
            mid = len(a) // 2
            left, left_count = sort_and_count(a[:mid])
            right, right_count = sort_and_count(a[mid:])

            merged, count = [], left_count + right_count
            i = j = 0
            while i < len(left) and j < len(right):
                if left[i] <= right[j]:  # Ties go left: equal values aren't inversions.
                    merged.append(left[i])
                    i += 1
                else:
                    count += len(left) - i  # right[j] is smaller than every left[i:].
                    merged.append(right[j])
                    j += 1
            merged += left[i:] + right[j:]
            return merged, count

        return sort_and_count(nums)[1]

class Solution:
    def trap(self, height: list[int]) -> int:
        left, right = 0, len(height) - 1
        # Tallest bars seen so far from each end.
        left_max = right_max = 0
        water = 0
        while left < right:
            # The lower side is the bottleneck: its water level is settled.
            if height[left] < height[right]:
                left_max = max(left_max, height[left])
                water += left_max - height[left]
                left += 1
            else:
                right_max = max(right_max, height[right])
                water += right_max - height[right]
                right -= 1
        return water

class Solution {
public:
    int trap(vector<int>& height) {
        int left = 0, right = (int)height.size() - 1;
        // Tallest bars seen so far from each end.
        int leftMax = 0, rightMax = 0;
        int water = 0;
        while (left < right) {
            // The lower side is the bottleneck: its water level is settled.
            if (height[left] < height[right]) {
                leftMax = max(leftMax, height[left]);
                water += leftMax - height[left];
                left++;
            } else {
                rightMax = max(rightMax, height[right]);
                water += rightMax - height[right];
                right--;
            }
        }
        return water;
    }
};

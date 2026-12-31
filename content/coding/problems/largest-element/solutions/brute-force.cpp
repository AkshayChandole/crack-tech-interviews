class Solution {
public:
    int largestElement(vector<int>& nums) {
        vector<int> sorted = nums;  // Don't reorder the caller's array.
        sort(sorted.begin(), sorted.end());
        return sorted.back();
    }
};

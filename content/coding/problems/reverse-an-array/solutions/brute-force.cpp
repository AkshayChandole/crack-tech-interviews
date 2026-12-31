class Solution {
public:
    void reverseArray(vector<int>& nums) {
        int n = nums.size();
        vector<int> reversed(n);
        for (int i = 0; i < n; i++) {
            reversed[i] = nums[n - 1 - i];
        }
        nums = reversed;  // Copy the buffer back.
    }
};

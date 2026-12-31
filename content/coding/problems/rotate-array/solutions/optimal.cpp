class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        int n = nums.size();
        k %= n;
        reverseRange(nums, 0, n - 1);  // [7 6 5 4 3 2 1]
        reverseRange(nums, 0, k - 1);  // [5 6 7 | 4 3 2 1]
        reverseRange(nums, k, n - 1);  // [5 6 7 | 1 2 3 4]
    }

private:
    void reverseRange(vector<int>& nums, int left, int right) {
        while (left < right) {
            swap(nums[left++], nums[right--]);
        }
    }
};

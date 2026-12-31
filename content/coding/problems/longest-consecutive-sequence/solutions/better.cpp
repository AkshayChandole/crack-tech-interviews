class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        if (nums.empty()) return 0;
        sort(nums.begin(), nums.end());

        int current = 1, longest = 1;
        for (int i = 1; i < (int)nums.size(); i++) {
            if (nums[i] == nums[i - 1]) continue;  // Duplicate: neither extend nor reset.
            current = nums[i] == nums[i - 1] + 1 ? current + 1 : 1;
            longest = max(longest, current);
        }
        return longest;
    }
};

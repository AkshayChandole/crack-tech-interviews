class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        int longest = 0;
        for (int x : nums) {
            int length = 1;
            while (contains(nums, x + length)) length++;  // Each check is a full scan.
            longest = max(longest, length);
        }
        return longest;
    }

private:
    bool contains(const vector<int>& nums, int value) {
        for (int y : nums) {
            if (y == value) return true;
        }
        return false;
    }
};

class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int n = nums.size();
        unordered_map<int, int> count;
        for (int x : nums) {
            if (++count[x] > n / 2) return x;
        }
        return -1;  // Unreachable.
    }
};

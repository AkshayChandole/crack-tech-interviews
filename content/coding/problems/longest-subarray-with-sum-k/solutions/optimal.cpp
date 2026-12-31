class Solution {
public:
    int maxSubArrayLen(vector<int>& nums, int k) {
        unordered_map<long long, int> first{{0, -1}};  // Empty prefix before index 0.
        long long prefix = 0;
        int longest = 0;
        for (int j = 0; j < (int)nums.size(); j++) {
            prefix += nums[j];
            auto it = first.find(prefix - k);
            if (it != first.end()) longest = max(longest, j - it->second);
            first.emplace(prefix, j);  // Keeps the earliest index: no overwrite.
        }
        return longest;
    }
};

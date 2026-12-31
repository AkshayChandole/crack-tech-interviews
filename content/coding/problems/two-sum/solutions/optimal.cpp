class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Value -> index of every number seen so far.
        unordered_map<int, int> seen;
        for (int i = 0; i < (int)nums.size(); i++) {
            int complement = target - nums[i];
            auto it = seen.find(complement);
            if (it != seen.end()) {
                return {it->second, i};
            }
            seen[nums[i]] = i;
        }
        return {};  // Unreachable: exactly one answer is guaranteed.
    }
};

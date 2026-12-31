class Solution {
public:
    vector<int> majorityElement(vector<int>& nums) {
        int n = nums.size();
        unordered_map<int, int> count;
        for (int x : nums) count[x]++;
        vector<int> result;
        for (auto& [value, c] : count) {
            if (c > n / 3) result.push_back(value);
        }
        return result;
    }
};

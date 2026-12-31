class Solution {
public:
    int sumHighestAndLowestFrequency(vector<int>& nums) {
        unordered_map<int, int> count;
        for (int x : nums) count[x]++;

        // Counts are final only now, after the whole array has been read.
        int highest = 0, lowest = nums.size();
        for (auto& [value, c] : count) {
            highest = max(highest, c);
            lowest = min(lowest, c);
        }
        return highest + lowest;
    }
};

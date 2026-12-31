class Solution {
public:
    int sumHighestAndLowestFrequency(vector<int>& nums) {
        int highest = 0, lowest = nums.size();
        for (int x : nums) {
            int count = 0;
            for (int y : nums) {
                if (y == x) count++;
            }
            highest = max(highest, count);
            lowest = min(lowest, count);
        }
        return highest + lowest;
    }
};

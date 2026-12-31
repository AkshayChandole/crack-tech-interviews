class Solution {
public:
    int mostFrequentElement(vector<int>& nums) {
        int best = nums[0], bestCount = 0;
        for (int x : nums) {
            int count = 0;
            for (int y : nums) {
                if (y == x) count++;
            }
            if (count > bestCount || (count == bestCount && x < best)) {
                best = x;  // More frequent, or equally frequent and smaller.
                bestCount = count;
            }
        }
        return best;
    }
};

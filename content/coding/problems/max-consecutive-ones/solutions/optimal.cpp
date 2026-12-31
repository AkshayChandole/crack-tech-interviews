class Solution {
public:
    int findMaxConsecutiveOnes(vector<int>& nums) {
        int current = 0, best = 0;
        for (int x : nums) {
            if (x == 1) {
                current++;
                best = max(best, current);
            } else {
                current = 0;  // A 0 ends the run.
            }
        }
        return best;
    }
};

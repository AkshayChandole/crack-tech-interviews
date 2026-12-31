class Solution {
public:
    vector<int> majorityElement(vector<int>& nums) {
        int cand1 = 0, cand2 = 0, count1 = 0, count2 = 0;
        for (int x : nums) {
            // Check matches before empty slots, so one value can't take both.
            if (count1 > 0 && x == cand1) {
                count1++;
            } else if (count2 > 0 && x == cand2) {
                count2++;
            } else if (count1 == 0) {
                cand1 = x;
                count1 = 1;
            } else if (count2 == 0) {
                cand2 = x;
                count2 = 1;
            } else {
                count1--;  // Cancel three different values.
                count2--;
            }
        }

        // Candidates aren't guaranteed to qualify: count them again.
        int n = nums.size(), real1 = 0, real2 = 0;
        for (int x : nums) {
            if (count1 > 0 && x == cand1) real1++;
            else if (count2 > 0 && x == cand2) real2++;
        }
        vector<int> result;
        if (real1 > n / 3) result.push_back(cand1);
        if (real2 > n / 3) result.push_back(cand2);
        return result;
    }
};

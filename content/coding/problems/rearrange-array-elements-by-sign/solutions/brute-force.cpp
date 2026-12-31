class Solution {
public:
    vector<int> rearrangeArray(vector<int>& nums) {
        vector<int> positives, negatives;
        for (int x : nums) {
            (x > 0 ? positives : negatives).push_back(x);
        }
        vector<int> result(nums.size());
        for (int i = 0; i < (int)positives.size(); i++) {
            result[2 * i] = positives[i];
            result[2 * i + 1] = negatives[i];
        }
        return result;
    }
};

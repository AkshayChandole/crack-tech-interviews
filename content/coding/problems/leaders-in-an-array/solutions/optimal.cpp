class Solution {
public:
    vector<int> leaders(vector<int>& nums) {
        vector<int> result;
        long long suffixMax = LLONG_MIN;  // Below any int.
        for (int i = (int)nums.size() - 1; i >= 0; i--) {
            if (nums[i] > suffixMax) {
                result.push_back(nums[i]);
                suffixMax = nums[i];
            }
        }
        reverse(result.begin(), result.end());  // Collected right to left.
        return result;
    }
};

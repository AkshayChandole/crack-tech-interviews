class Solution {
public:
    vector<int> majorityElement(vector<int>& nums) {
        int n = nums.size();
        vector<int> result;
        for (int x : nums) {
            if (find(result.begin(), result.end(), x) != result.end()) continue;
            int count = 0;
            for (int y : nums) {
                if (y == x) count++;
            }
            if (count > n / 3) result.push_back(x);
        }
        return result;
    }
};

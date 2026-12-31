class Solution {
public:
    int secondLargest(vector<int>& nums) {
        int largest = *max_element(nums.begin(), nums.end());
        int second = -1;
        for (int x : nums) {
            if (x < largest && x > second) {
                second = x;
            }
        }
        return second;
    }
};

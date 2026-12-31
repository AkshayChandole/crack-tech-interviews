class Solution {
public:
    int secondLargest(vector<int>& nums) {
        vector<int> sorted = nums;
        sort(sorted.begin(), sorted.end());
        int n = sorted.size();
        // Skip every copy of the largest value.
        for (int i = n - 2; i >= 0; i--) {
            if (sorted[i] != sorted[n - 1]) {
                return sorted[i];
            }
        }
        return -1;
    }
};

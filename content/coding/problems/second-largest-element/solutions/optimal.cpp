class Solution {
public:
    int secondLargest(vector<int>& nums) {
        int largest = -1, second = -1;  // Values are non-negative.
        for (int x : nums) {
            if (x > largest) {
                second = largest;  // Demote the old largest first.
                largest = x;
            } else if (x < largest && x > second) {
                second = x;
            }
        }
        return second;
    }
};

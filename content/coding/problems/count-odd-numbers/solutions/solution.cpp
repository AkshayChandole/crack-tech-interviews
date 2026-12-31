class Solution {
public:
    int countOdd(vector<int>& nums) {
        int count = 0;
        for (int x : nums) {
            // != 0, not == 1: in C++ -3 % 2 is -1.
            if (x % 2 != 0) {
                count++;
            }
        }
        return count;
    }
};

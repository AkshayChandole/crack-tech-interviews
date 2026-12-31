class Solution {
public:
    vector<int> findErrorNums(vector<int>& nums) {
        long long n = nums.size();
        long long sum = 0, squares = 0;  // 64-bit: squares exceed INT_MAX.
        for (int x : nums) {
            sum += x;
            squares += (long long)x * x;
        }
        long long diff = sum - n * (n + 1) / 2;                       // x - y
        long long squareDiff = squares - n * (n + 1) * (2 * n + 1) / 6;  // x² - y²
        long long total = squareDiff / diff;                          // x + y
        return {(int)((total + diff) / 2), (int)((total - diff) / 2)};
    }
};

// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums, int k) { return Solution().maxSubArrayLen(nums, k); }

int reference(const vector<int>& nums, int k) {
    int n = nums.size(), longest = 0;
    for (int i = 0; i < n; i++) {
        long long sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum == k) longest = max(longest, j - i + 1);
        }
    }
    return longest;
}

int main() {
    expect_eq(solve({1, -1, 5, -2, 3}, 3), 4, "example 1");
    expect_eq(solve({-2, -1, 2, 1}, 1), 2, "example 2");
    expect_eq(solve({1, 2, 3}, 7), 0, "no subarray");
    expect_eq(solve({0, 0, 0, 0}, 0), 4, "all zeros");
    expect_eq(solve({5}, 5), 1, "single element");
    expect_eq(solve({3, 1, 2}, 6), 3, "whole array");
    expect_eq(solve(vector<int>(30000, 10000), 300000000), 30000, "sum beyond 32 bits");

    mt19937 rng(325);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(1 + rng() % 300);
        for (int& x : nums) x = (int)(rng() % 11) - 5;
        int k = (int)(rng() % 21) - 10;
        expect_eq(solve(nums, k), reference(nums, k), "random array " + to_string(trial));
    }
    return testing::finish();
}

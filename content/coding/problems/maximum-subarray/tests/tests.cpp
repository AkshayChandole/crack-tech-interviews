// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().maxSubArray(nums); }

int main() {
    expect_eq(solve({-2, 1, -3, 4, -1, 2, 1, -5, 4}), 6, "example 1");
    expect_eq(solve({5, 4, -1, 7, 8}), 23, "whole array");
    expect_eq(solve({-3, -1, -2}), -1, "all negative");
    expect_eq(solve({1}), 1, "single element");
    expect_eq(solve({-10000}), -10000, "single negative");
    expect_eq(solve({2, -1, 2, -1, 2}), 4, "dips worth keeping");
    vector<int> large(3000, 10000);
    expect_eq(solve(large), 30000000, "large input");
    return testing::finish();
}

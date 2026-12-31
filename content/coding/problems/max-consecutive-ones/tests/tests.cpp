// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().findMaxConsecutiveOnes(nums); }

int main() {
    expect_eq(solve({1, 1, 0, 1, 1, 1}), 3, "run at the end");
    expect_eq(solve({1, 0, 1, 1, 0, 1}), 2, "run in the middle");
    expect_eq(solve({0, 0}), 0, "no ones");
    expect_eq(solve({1}), 1, "single one");
    vector<int> large(5000, 1);
    large[2500] = 0;
    expect_eq(solve(large), 2500, "large input");
    return testing::finish();
}

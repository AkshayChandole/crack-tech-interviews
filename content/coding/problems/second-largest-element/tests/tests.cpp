// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().secondLargest(nums); }

int main() {
    expect_eq(solve({12, 35, 1, 10, 34, 1}), 34, "example 1");
    expect_eq(solve({10, 10, 5}), 5, "duplicate maximum");
    expect_eq(solve({7, 7, 7}), -1, "all equal");
    expect_eq(solve({4}), -1, "single element");
    expect_eq(solve({1, 2}), 1, "increasing pair");
    expect_eq(solve({2, 1}), 1, "decreasing pair");
    expect_eq(solve({0, 1000000000, 0}), 0, "zero is a valid answer");
    vector<int> large(100000);
    iota(large.begin(), large.end(), 0);
    expect_eq(solve(large), 99998, "large input");
    return testing::finish();
}

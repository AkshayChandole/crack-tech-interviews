// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().largestElement(nums); }

int main() {
    expect_eq(solve({3, 9, 2, 9, 5}), 9, "repeated maximum");
    expect_eq(solve({-8, -3, -12}), -3, "all negative");
    expect_eq(solve({4}), 4, "single element");
    expect_eq(solve({1000000000, -1000000000}), 1000000000, "maximum first");
    vector<int> large(100000);
    iota(large.begin(), large.end(), -50000);
    expect_eq(solve(large), 49999, "maximum last");
    return testing::finish();
}

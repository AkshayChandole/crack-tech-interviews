// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().countOdd(nums); }

int main() {
    expect_eq(solve({1, 2, 3, 4, 5}), 3, "example 1");
    expect_eq(solve({-3, -2, 0, 7}), 2, "negatives and zero");
    expect_eq(solve({2, 4, 6}), 0, "no odd numbers");
    expect_eq(solve({-1}), 1, "single negative odd");
    expect_eq(solve({-1000000000, 999999999, -999999999}), 2, "extremes");
    return testing::finish();
}

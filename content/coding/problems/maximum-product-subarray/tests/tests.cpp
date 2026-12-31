// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().maxProduct(nums); }

int main() {
    expect_eq(solve({2, 3, -2, 4}), 6, "example 1");
    expect_eq(solve({-2, 0, -1}), 0, "zero splits");
    expect_eq(solve({-2, 3, -4}), 24, "two negatives");
    expect_eq(solve({-3}), -3, "single negative");
    expect_eq(solve({0, 2}), 2, "after a zero");
    expect_eq(solve({2, -5, -2, -4, 3}), 24, "drop a prefix");
    expect_eq(solve({-1, -2, -3, 0, 1}), 6, "drop a negative at the edge");
    return testing::finish();
}

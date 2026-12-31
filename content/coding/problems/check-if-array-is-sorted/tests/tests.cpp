// Shared by every C++ approach; see scripts/test-solutions.mjs.

bool solve(vector<int> nums) { return Solution().isSorted(nums); }

int main() {
    expect_eq(solve({1, 2, 2, 5}), true, "equal neighbors");
    expect_eq(solve({1, 3, 2}), false, "step down");
    expect_eq(solve({7}), true, "single element");
    expect_eq(solve({5, 4, 3}), false, "decreasing");
    expect_eq(solve({-1000000000, 0, 1000000000}), true, "extremes");
    expect_eq(solve({1, 2, 3, 4, 0}), false, "violation at the end");
    return testing::finish();
}

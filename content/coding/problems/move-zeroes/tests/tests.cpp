// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) {
    Solution().moveZeroes(nums);
    return nums;
}

int main() {
    expect_eq(solve({0, 1, 0, 3, 12}), vector<int>{1, 3, 12, 0, 0}, "example 1");
    expect_eq(solve({0}), vector<int>{0}, "single zero");
    expect_eq(solve({1, 2, 3}), vector<int>{1, 2, 3}, "no zeros");
    expect_eq(solve({0, 0, 1}), vector<int>{1, 0, 0}, "zeros first");
    expect_eq(solve({-1, 0, INT_MIN, 0, INT_MAX}),
              vector<int>{-1, INT_MIN, INT_MAX, 0, 0}, "negatives keep order");
    return testing::finish();
}

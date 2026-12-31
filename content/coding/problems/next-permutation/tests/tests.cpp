// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) {
    Solution().nextPermutation(nums);
    return nums;
}

int main() {
    expect_eq(solve({1, 2, 3}), vector<int>{1, 3, 2}, "example 1");
    expect_eq(solve({3, 2, 1}), vector<int>{1, 2, 3}, "wraps around");
    expect_eq(solve({1, 1, 5}), vector<int>{1, 5, 1}, "duplicates");
    expect_eq(solve({1, 3, 5, 4, 2}), vector<int>{1, 4, 2, 3, 5}, "worked example");
    expect_eq(solve({1}), vector<int>{1}, "single element");
    expect_eq(solve({2, 2, 0, 4, 3, 1}), vector<int>{2, 2, 1, 0, 3, 4},
              "pivot in the middle");
    expect_eq(solve({5, 1, 1}), vector<int>{1, 1, 5}, "last with duplicates");
    return testing::finish();
}

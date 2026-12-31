// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) {
    Solution().sortColors(nums);
    return nums;
}

int main() {
    expect_eq(solve({2, 0, 2, 1, 1, 0}), vector<int>{0, 0, 1, 1, 2, 2}, "example 1");
    expect_eq(solve({2, 0, 1}), vector<int>{0, 1, 2}, "example 2");
    expect_eq(solve({1}), vector<int>{1}, "single element");
    expect_eq(solve({2, 2, 2}), vector<int>{2, 2, 2}, "all twos");
    expect_eq(solve({2, 1, 0, 2, 1, 0}), vector<int>{0, 0, 1, 1, 2, 2}, "reversed");
    expect_eq(solve({1, 2, 0}), vector<int>{0, 1, 2}, "2 then 0 swapped into mid");
    return testing::finish();
}

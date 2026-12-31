// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) {
    Solution().reverseArray(nums);
    return nums;
}

int main() {
    expect_eq(solve({1, 2, 3, 4, 5}), vector<int>{5, 4, 3, 2, 1}, "odd length");
    expect_eq(solve({10, 20}), vector<int>{20, 10}, "even length");
    expect_eq(solve({7}), vector<int>{7}, "single element");
    expect_eq(solve({3, 3, 1}), vector<int>{1, 3, 3}, "duplicates");
    vector<int> large(100000);
    iota(large.begin(), large.end(), 0);
    vector<int> expected(large.rbegin(), large.rend());
    expect_eq(solve(large), expected, "large input");
    return testing::finish();
}

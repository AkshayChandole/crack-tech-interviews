// Shared by every C++ approach; see scripts/test-solutions.mjs.

// Returns the first k elements, which is all the problem checks.
vector<int> solve(vector<int> nums) {
    int k = Solution().removeDuplicates(nums);
    return vector<int>(nums.begin(), nums.begin() + k);
}

int main() {
    expect_eq(solve({1, 1, 2}), vector<int>{1, 2}, "example 1");
    expect_eq(solve({0, 0, 1, 1, 1, 2, 2, 3, 3, 4}), vector<int>{0, 1, 2, 3, 4},
              "example 2");
    expect_eq(solve({5}), vector<int>{5}, "single element");
    expect_eq(solve({-100, -100, -100}), vector<int>{-100}, "all equal");
    expect_eq(solve({-1, 0, 100}), vector<int>{-1, 0, 100}, "already unique");
    return testing::finish();
}

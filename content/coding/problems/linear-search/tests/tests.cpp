// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums, int target) {
    return Solution().linearSearch(nums, target);
}

int main() {
    expect_eq(solve({4, 7, 1, 7}, 7), 1, "first of two");
    expect_eq(solve({4, 7, 1}, 5), -1, "missing");
    expect_eq(solve({9}, 9), 0, "single match");
    expect_eq(solve({1, 2, 3}, 3), 2, "last element");
    expect_eq(solve({-1000000000, 1000000000}, -1000000000), 0, "extremes");
    return testing::finish();
}

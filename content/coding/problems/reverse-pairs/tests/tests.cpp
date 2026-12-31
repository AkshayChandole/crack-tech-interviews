// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().reversePairs(nums); }

int main() {
    expect_eq(solve({1, 3, 2, 3, 1}), 2, "example 1");
    expect_eq(solve({2, 4, 3, 5, 1}), 3, "example 2");
    expect_eq(solve({5}), 0, "single element");
    expect_eq(solve({-5, -5}), 1, "negatives");
    expect_eq(solve({INT_MAX, INT_MAX, INT_MAX}), 0, "no overflow");
    expect_eq(solve({INT_MAX, INT_MIN}), 1, "extreme pair");
    vector<int> large(3000);
    iota(large.rbegin(), large.rend(), 0);  // 2999, ..., 0
    int expected = 0;
    for (int a = 0; a < 3000; a++)
        for (int b = 0; b < a; b++)
            if (a > 2 * b) expected++;
    expect_eq(solve(large), expected, "large reversed");
    return testing::finish();
}

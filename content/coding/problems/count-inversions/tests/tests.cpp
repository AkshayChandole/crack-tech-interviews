// Shared by every C++ approach; see scripts/test-solutions.mjs.

long long solve(vector<int> nums) { return Solution().countInversions(nums); }

int main() {
    expect_eq(solve({2, 4, 1, 3, 5}), 3LL, "example 1");
    expect_eq(solve({5, 4, 3, 2, 1}), 10LL, "reversed");
    expect_eq(solve({1, 1, 1}), 0LL, "equal values");
    expect_eq(solve({1, 2, 3}), 0LL, "sorted");
    expect_eq(solve({7}), 0LL, "single element");
    expect_eq(solve({3, -1, 2, -1}), 4LL, "negatives and duplicates");
    vector<int> large(3000);
    iota(large.rbegin(), large.rend(), 0);  // 2999, 2998, ..., 0
    expect_eq(solve(large), 4498500LL, "large reversed");
    return testing::finish();
}

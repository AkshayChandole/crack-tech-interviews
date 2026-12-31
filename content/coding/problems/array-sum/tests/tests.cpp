// Shared by every C++ approach; see scripts/test-solutions.mjs.

long long solve(vector<int> nums) { return Solution().arraySum(nums); }

int main() {
    expect_eq(solve({1, 2, 3, 4}), 10LL, "example 1");
    expect_eq(solve({-5, 5, 7}), 7LL, "negatives cancel");
    expect_eq(solve({1000000000, 1000000000, 1000000000}), 3000000000LL,
              "exceeds 32 bits");
    expect_eq(solve({42}), 42LL, "single element");
    expect_eq(solve({-1, -2, -3}), -6LL, "all negative");
    expect_eq(solve(vector<int>(100000, -1000000000)), -100000000000000LL,
              "largest negative total");
    return testing::finish();
}

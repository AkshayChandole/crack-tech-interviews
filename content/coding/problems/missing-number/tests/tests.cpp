// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().missingNumber(nums); }

int main() {
    expect_eq(solve({3, 0, 1}), 2, "example 1");
    expect_eq(solve({0, 1}), 2, "missing n");
    expect_eq(solve({9, 6, 4, 2, 3, 5, 7, 0, 1}), 8, "example 3");
    expect_eq(solve({1}), 0, "missing zero");
    expect_eq(solve({0}), 1, "single zero");
    vector<int> large;
    for (int i = 0; i <= 3000; i++) {
        if (i != 1234) large.push_back(i);
    }
    reverse(large.begin(), large.end());
    expect_eq(solve(large), 1234, "large input");
    return testing::finish();
}

// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) { return Solution().findErrorNums(nums); }

int main() {
    expect_eq(solve({1, 2, 2, 4}), vector<int>{2, 3}, "example 1");
    expect_eq(solve({3, 1, 3}), vector<int>{3, 2}, "example 2");
    expect_eq(solve({1, 1}), vector<int>{1, 2}, "missing n");
    expect_eq(solve({2, 2}), vector<int>{2, 1}, "missing 1");
    vector<int> large;
    for (int i = 1; i <= 3000; i++) large.push_back(i == 1500 ? 2999 : i);
    expect_eq(solve(large), vector<int>{2999, 1500}, "large input");
    return testing::finish();
}

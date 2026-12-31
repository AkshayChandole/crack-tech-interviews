// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) { return Solution().leaders(nums); }

int main() {
    expect_eq(solve({16, 17, 4, 3, 5, 2}), vector<int>{17, 5, 2}, "example 1");
    expect_eq(solve({5, 5, 3}), vector<int>{5, 3}, "equal values");
    expect_eq(solve({1, 2, 3}), vector<int>{3}, "increasing");
    expect_eq(solve({3, 2, 1}), vector<int>{3, 2, 1}, "decreasing");
    expect_eq(solve({-3, -5}), vector<int>{-3, -5}, "negatives");
    expect_eq(solve({42}), vector<int>{42}, "single element");
    return testing::finish();
}

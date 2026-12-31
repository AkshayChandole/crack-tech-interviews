// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) { return Solution().rearrangeArray(nums); }

int main() {
    expect_eq(solve({3, 1, -2, -5, 2, -4}), vector<int>{3, -2, 1, -5, 2, -4},
              "example 1");
    expect_eq(solve({-1, 1}), vector<int>{1, -1}, "negative first");
    expect_eq(solve({-3, -2, -1, 1, 2, 3}), vector<int>{1, -3, 2, -2, 3, -1},
              "grouped by sign");
    expect_eq(solve({100000, -100000}), vector<int>{100000, -100000}, "extremes");
    return testing::finish();
}

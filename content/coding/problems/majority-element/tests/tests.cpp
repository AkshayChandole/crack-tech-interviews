// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().majorityElement(nums); }

int main() {
    expect_eq(solve({3, 2, 3}), 3, "example 1");
    expect_eq(solve({2, 2, 1, 1, 1, 2, 2}), 2, "example 2");
    expect_eq(solve({7}), 7, "single element");
    expect_eq(solve({-1000000000, 5, -1000000000}), -1000000000, "negative majority");
    expect_eq(solve({1, 2, 3, 4, 9, 9, 9, 9, 9}), 9, "majority at the end");
    vector<int> large;
    for (int i = 0; i < 2000; i++) large.push_back(i % 2 == 0 ? 4 : i);
    large.push_back(4);
    expect_eq(solve(large), 4, "alternating");
    return testing::finish();
}

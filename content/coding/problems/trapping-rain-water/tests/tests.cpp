// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> height) { return Solution().trap(height); }

int main() {
    expect_eq(solve({0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}), 6, "example 1");
    expect_eq(solve({4, 2, 0, 3, 2, 5}), 9, "example 2");
    expect_eq(solve({5}), 0, "single bar");
    expect_eq(solve({1, 2, 3, 4}), 0, "increasing");
    expect_eq(solve({4, 3, 2, 1}), 0, "decreasing");
    expect_eq(solve({2, 0, 2}), 2, "one pit");
    expect_eq(solve({5, 4, 1, 2}), 1, "lower right wall");
    expect_eq(solve({3, 3, 3}), 0, "flat");
    expect_eq(solve({0, 0, 0}), 0, "all zero");

    vector<int> wide(3000, 0);
    wide.front() = wide.back() = 100000;
    expect_eq(solve(wide), 2998 * 100000, "wide and deep");
    return testing::finish();
}

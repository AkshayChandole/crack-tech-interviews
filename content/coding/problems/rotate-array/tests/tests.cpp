// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums, int k) {
    Solution().rotate(nums, k);
    return nums;
}

int main() {
    expect_eq(solve({1, 2, 3, 4, 5, 6, 7}, 3), vector<int>{5, 6, 7, 1, 2, 3, 4},
              "example 1");
    expect_eq(solve({-1, -100, 3, 99}, 2), vector<int>{3, 99, -1, -100},
              "example 2");
    expect_eq(solve({1, 2}, 5), vector<int>{2, 1}, "k larger than n");
    expect_eq(solve({1, 2, 3}, 0), vector<int>{1, 2, 3}, "k is zero");
    expect_eq(solve({1, 2, 3}, 3), vector<int>{1, 2, 3}, "k equals n");
    expect_eq(solve({9}, 4), vector<int>{9}, "single element");
    expect_eq(solve({INT_MIN, INT_MAX}, 1), vector<int>{INT_MAX, INT_MIN},
              "extreme values");
    vector<int> large(2000), expected(2000);
    iota(large.begin(), large.end(), 0);
    for (int i = 0; i < 2000; i++) expected[(i + 700) % 2000] = i;
    expect_eq(solve(large, 700), expected, "large input");
    return testing::finish();
}

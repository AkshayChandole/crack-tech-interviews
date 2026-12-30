// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums, int target) {
    vector<int> answer = Solution().twoSum(nums, target);
    sort(answer.begin(), answer.end());  // Any order is accepted.
    return answer;
}

int main() {
    expect_eq(solve({2, 7, 11, 15}, 9), vector<int>{0, 1}, "example 1");
    expect_eq(solve({3, 2, 4}, 6), vector<int>{1, 2}, "example 2");
    expect_eq(solve({3, 3}, 6), vector<int>{0, 1}, "duplicate values");
    expect_eq(solve({-3, 4, 3, 90}, 0), vector<int>{0, 2}, "negative numbers");
    expect_eq(solve({0, 4, 3, 0}, 0), vector<int>{0, 3}, "zeros");
    expect_eq(solve({1000000000, 7, -999999995}, 5), vector<int>{0, 2},
              "extreme values");

    vector<int> large(2000);
    iota(large.begin(), large.end(), 0);
    expect_eq(solve(large, 3997), vector<int>{1998, 1999}, "answer at the end");
    return testing::finish();
}

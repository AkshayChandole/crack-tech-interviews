// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) {
    vector<int> answer = Solution().majorityElement(nums);
    sort(answer.begin(), answer.end());  // Any order is accepted.
    return answer;
}

int main() {
    expect_eq(solve({3, 2, 3}), vector<int>{3}, "example 1");
    expect_eq(solve({1, 2}), vector<int>{1, 2}, "every value qualifies");
    expect_eq(solve({1, 1, 1, 3, 3, 2, 2, 2}), vector<int>{1, 2}, "two winners");
    expect_eq(solve({1, 2, 3}), vector<int>{}, "no winner");
    expect_eq(solve({5}), vector<int>{5}, "single element");
    expect_eq(solve({0, 0, 0}), vector<int>{0}, "zero value");
    expect_eq(solve({2, 2, 1, 3}), vector<int>{2}, "one winner of four");
    expect_eq(solve({4, 1, 2, 3, 4, 4, 3, 2, 1, 4}), vector<int>{4},
              "winner scattered");
    return testing::finish();
}

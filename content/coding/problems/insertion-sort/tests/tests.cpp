// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) {
    Solution().insertionSort(nums);
    return nums;
}

vector<int> sortedCopy(vector<int> nums) {
    sort(nums.begin(), nums.end());
    return nums;
}

int main() {
    expect_eq(solve({5, 2, 9, 1, 5, 6}), vector<int>{1, 2, 5, 5, 6, 9}, "example 1");
    expect_eq(solve({3, -1, 0, -1}), vector<int>{-1, -1, 0, 3}, "negatives and duplicates");
    expect_eq(solve({1, 2, 3, 4}), vector<int>{1, 2, 3, 4}, "already sorted");
    expect_eq(solve({4, 3, 2, 1}), vector<int>{1, 2, 3, 4}, "reversed");
    expect_eq(solve({7}), vector<int>{7}, "single element");
    expect_eq(solve({}), vector<int>{}, "empty");
    expect_eq(solve({2, 2, 2}), vector<int>{2, 2, 2}, "all equal");
    expect_eq(solve({INT_MAX, INT_MIN, 0}), vector<int>{INT_MIN, 0, INT_MAX}, "extremes");

    mt19937 rng(42);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(rng() % 300);
        for (int& x : nums) x = (int)(rng() % 2001) - 1000;
        expect_eq(solve(nums), sortedCopy(nums), "random array " + to_string(trial));
    }
    return testing::finish();
}

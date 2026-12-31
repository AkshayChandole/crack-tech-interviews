// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums) { return Solution().sortArray(nums); }

vector<int> sortedCopy(vector<int> nums) {
    sort(nums.begin(), nums.end());
    return nums;
}

int main() {
    expect_eq(solve({5, 2, 3, 1}), vector<int>{1, 2, 3, 5}, "example 1");
    expect_eq(solve({5, 1, 1, 2, 0, 0}), vector<int>{0, 0, 1, 1, 2, 5}, "duplicates");
    expect_eq(solve({7}), vector<int>{7}, "single element");
    expect_eq(solve({-50000, 50000, 0}), vector<int>{-50000, 0, 50000}, "extremes");

    mt19937 rng(912);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(1 + rng() % 300);
        for (int& x : nums) x = (int)(rng() % 100001) - 50000;
        expect_eq(solve(nums), sortedCopy(nums), "random array " + to_string(trial));
    }
    vector<int> reversed(2000);
    iota(reversed.rbegin(), reversed.rend(), 0);
    vector<int> ascending(2000);
    iota(ascending.begin(), ascending.end(), 0);
    expect_eq(solve(reversed), ascending, "large reversed");
    return testing::finish();
}

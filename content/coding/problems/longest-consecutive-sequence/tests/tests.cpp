// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().longestConsecutive(nums); }

int reference(vector<int> nums) {
    set<int> values(nums.begin(), nums.end());
    int longest = 0, current = 0, previous = 0;
    bool first = true;
    for (int x : values) {
        current = (!first && x == previous + 1) ? current + 1 : 1;
        longest = max(longest, current);
        previous = x, first = false;
    }
    return longest;
}

int main() {
    expect_eq(solve({100, 4, 200, 1, 3, 2}), 4, "example 1");
    expect_eq(solve({0, 3, 7, 2, 5, 8, 4, 6, 0, 1}), 9, "example 2");
    expect_eq(solve({}), 0, "empty array");
    expect_eq(solve({5}), 1, "single element");
    expect_eq(solve({1, 0, 1, 2}), 3, "duplicates");
    expect_eq(solve({-3, -1, -2, 5}), 3, "negative values");
    expect_eq(solve({1000000000, -1000000000}), 1, "extremes");

    mt19937 rng(128);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(rng() % 200);
        for (int& x : nums) x = (int)(rng() % 101) - 50;  // Dense range: long runs.
        expect_eq(solve(nums), reference(nums), "random array " + to_string(trial));
    }
    return testing::finish();
}

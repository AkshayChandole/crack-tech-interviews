// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().sumHighestAndLowestFrequency(nums); }

int reference(const vector<int>& nums) {
    map<int, int> count;
    for (int x : nums) count[x]++;
    int highest = 0, lowest = INT_MAX;
    for (auto& [value, c] : count) highest = max(highest, c), lowest = min(lowest, c);
    return highest + lowest;
}

int main() {
    expect_eq(solve({1, 2, 2, 3, 3, 3}), 4, "example 1");
    expect_eq(solve({5, 5, 5, 5}), 8, "one distinct value");
    expect_eq(solve({7}), 2, "single element");
    expect_eq(solve({1, 2, 3, 4}), 2, "all distinct");
    expect_eq(solve({-10000, 10000, 10000}), 3, "extremes");

    mt19937 rng(23);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(1 + rng() % 300);
        for (int& x : nums) x = (int)(rng() % 15) - 7;
        expect_eq(solve(nums), reference(nums), "random array " + to_string(trial));
    }
    return testing::finish();
}

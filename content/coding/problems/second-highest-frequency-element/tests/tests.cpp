// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().secondMostFrequentElement(nums); }

// Reference answer built from the sorted list of distinct counts.
int reference(const vector<int>& nums) {
    map<int, int> count;
    for (int x : nums) count[x]++;
    set<int> counts;
    for (auto& [value, c] : count) counts.insert(c);
    if (counts.size() < 2) return -1;
    int target = *next(counts.rbegin());
    for (auto& [value, c] : count) {
        if (c == target) return value;  // Ordered map: smallest value first.
    }
    return -1;
}

int main() {
    expect_eq(solve({1, 2, 2, 3, 3, 3}), 2, "example 1");
    expect_eq(solve({4, 4, 5, 5, 6}), 6, "tie for first is not second");
    expect_eq(solve({1, 2, 3}), -1, "all counts equal");
    expect_eq(solve({5}), -1, "single element");
    expect_eq(solve({9, 9, 9, 8, 7, 7, 1, 1}), 1, "tie for second picks the smaller value");
    expect_eq(solve({0, 0, 10000}), 10000, "extremes");

    mt19937 rng(17);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(1 + rng() % 300);
        for (int& x : nums) x = (int)(rng() % 12);  // Small range: many ties.
        expect_eq(solve(nums), reference(nums), "random array " + to_string(trial));
    }
    return testing::finish();
}

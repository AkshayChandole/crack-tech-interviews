// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums) { return Solution().mostFrequentElement(nums); }

// Reference answer: the ordered map visits smaller values first, so ties keep the smallest.
int reference(const vector<int>& nums) {
    map<int, int> count;
    for (int x : nums) count[x]++;
    int best = 0, bestCount = 0;
    for (auto& [value, c] : count) {
        if (c > bestCount) best = value, bestCount = c;
    }
    return best;
}

int main() {
    expect_eq(solve({1, 2, 2, 3, 3, 3}), 3, "example 1");
    expect_eq(solve({4, 4, 5, 5, 6}), 4, "tie picks the smaller value");
    expect_eq(solve({7}), 7, "single element");
    expect_eq(solve({9, 8, 7}), 7, "all distinct");
    expect_eq(solve({-3, -3, 2, 2, -5}), -3, "negative values");
    expect_eq(solve({10000, -10000, 10000}), 10000, "extremes");

    mt19937 rng(7);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(1 + rng() % 300);
        for (int& x : nums) x = (int)(rng() % 11) - 5;  // Small range: many ties.
        expect_eq(solve(nums), reference(nums), "random array " + to_string(trial));
    }
    return testing::finish();
}

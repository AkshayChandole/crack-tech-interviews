// Shared by every C++ approach; see scripts/test-solutions.mjs.

long long solve(vector<int> nums, int k) { return Solution().subarraysWithXorK(nums, k); }

long long reference(const vector<int>& nums, int k) {
    long long count = 0;
    for (size_t i = 0; i < nums.size(); i++) {
        int x = 0;
        for (size_t j = i; j < nums.size(); j++) {
            x ^= nums[j];
            if (x == k) count++;
        }
    }
    return count;
}

int main() {
    expect_eq(solve({4, 2, 2, 6, 4}, 6), 4LL, "example 1");
    expect_eq(solve({5, 6, 7, 8, 9}, 5), 2LL, "example 2");
    expect_eq(solve({0, 0, 0}, 0), 6LL, "zeros with k = 0");
    expect_eq(solve({1}, 2), 0LL, "no subarray");
    expect_eq(solve({1000000000, 1000000000}, 0), 1LL, "extremes");

    mt19937 rng(42);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(1 + rng() % 300);
        for (int& x : nums) x = (int)(rng() % 16);  // Small values: many matches.
        int k = (int)(rng() % 16);
        expect_eq(solve(nums, k), reference(nums, k), "random array " + to_string(trial));
    }
    return testing::finish();
}

// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(vector<int> nums, int k) { return Solution().subarraySum(nums, k); }

int reference(const vector<int>& nums, int k) {
    int count = 0;
    for (size_t i = 0; i < nums.size(); i++) {
        int sum = 0;
        for (size_t j = i; j < nums.size(); j++) {
            sum += nums[j];
            if (sum == k) count++;
        }
    }
    return count;
}

int main() {
    expect_eq(solve({1, 1, 1}, 2), 2, "example 1");
    expect_eq(solve({1, 2, 3}, 3), 2, "example 2");
    expect_eq(solve({0, 0, 0}, 0), 6, "zeros with k = 0");
    expect_eq(solve({1, -1, 1, -1}, 0), 4, "negatives");
    expect_eq(solve({5}, 3), 0, "no subarray");
    expect_eq(solve({-1000, 1000, -1000}, -1000), 3, "extremes");

    mt19937 rng(560);  // Fixed seed: the same "random" arrays every run.
    for (int trial = 0; trial < 30; trial++) {
        vector<int> nums(1 + rng() % 300);
        for (int& x : nums) x = (int)(rng() % 11) - 5;
        int k = (int)(rng() % 21) - 10;
        expect_eq(solve(nums, k), reference(nums, k), "random array " + to_string(trial));
    }
    return testing::finish();
}

// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> nums1, int m, vector<int> nums2, int n) {
    Solution().merge(nums1, m, nums2, n);
    return nums1;
}

int main() {
    expect_eq(solve({1, 2, 3, 0, 0, 0}, 3, {2, 5, 6}, 3),
              vector<int>{1, 2, 2, 3, 5, 6}, "example 1");
    expect_eq(solve({0}, 0, {1}, 1), vector<int>{1}, "empty nums1");
    expect_eq(solve({1}, 1, {}, 0), vector<int>{1}, "empty nums2");
    expect_eq(solve({4, 5, 6, 0, 0, 0}, 3, {1, 2, 3}, 3),
              vector<int>{1, 2, 3, 4, 5, 6}, "nums2 all smaller");
    expect_eq(solve({-1000000000, 0, 0}, 1, {-1000000000, 1000000000}, 2),
              vector<int>{-1000000000, -1000000000, 1000000000}, "extremes");
    return testing::finish();
}

// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> a, vector<int> b) {
    return Solution().sortedUnion(a, b);
}

int main() {
    expect_eq(solve({1, 2, 3, 4, 5}, {1, 2, 3, 6, 7}),
              vector<int>{1, 2, 3, 4, 5, 6, 7}, "example 1");
    expect_eq(solve({2, 2, 3, 4, 5}, {1, 1, 2, 3, 4}),
              vector<int>{1, 2, 3, 4, 5}, "duplicates");
    expect_eq(solve({1, 1, 1}, {5, 6}), vector<int>{1, 5, 6}, "no overlap");
    expect_eq(solve({3}, {3}), vector<int>{3}, "identical");
    expect_eq(solve({-1000000000, 0}, {0, 1000000000}),
              vector<int>{-1000000000, 0, 1000000000}, "extremes");
    expect_eq(solve({7, 8, 9}, {1, 1, 2}), vector<int>{1, 2, 7, 8, 9},
              "leftovers from the first array");
    return testing::finish();
}

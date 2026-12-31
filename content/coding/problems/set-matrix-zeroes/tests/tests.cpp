// Shared by every C++ approach; see scripts/test-solutions.mjs.

using Matrix = vector<vector<int>>;

Matrix solve(Matrix matrix) {
    Solution().setZeroes(matrix);
    return matrix;
}

int main() {
    expect_eq(solve({{1, 1, 1}, {1, 0, 1}, {1, 1, 1}}),
              Matrix{{1, 0, 1}, {0, 0, 0}, {1, 0, 1}}, "example 1");
    expect_eq(solve({{0, 1, 2, 0}, {3, 4, 5, 2}, {1, 3, 1, 5}}),
              Matrix{{0, 0, 0, 0}, {0, 4, 5, 0}, {0, 3, 1, 0}}, "zeros in row 0");
    expect_eq(solve({{1, 2}, {0, 3}}), Matrix{{0, 2}, {0, 0}}, "zero in column 0 only");
    expect_eq(solve({{1, 0}, {2, 3}}), Matrix{{0, 0}, {2, 0}}, "zero in row 0 only");
    expect_eq(solve({{5}}), Matrix{{5}}, "no zeros");
    expect_eq(solve({{0}}), Matrix{{0}}, "single zero");
    expect_eq(solve({{1, 2, 3}, {4, 5, 0}}), Matrix{{1, 2, 0}, {0, 0, 0}}, "last column");
    return testing::finish();
}

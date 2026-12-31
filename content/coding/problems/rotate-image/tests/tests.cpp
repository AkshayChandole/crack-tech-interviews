// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<vector<int>> solve(vector<vector<int>> matrix) {
    Solution().rotate(matrix);
    return matrix;
}

int main() {
    expect_eq(solve({{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}),
              vector<vector<int>>{{7, 4, 1}, {8, 5, 2}, {9, 6, 3}}, "3 x 3");
    expect_eq(solve({{5, 1}, {2, 4}}), vector<vector<int>>{{2, 5}, {4, 1}}, "2 x 2");
    expect_eq(solve({{9}}), vector<vector<int>>{{9}}, "1 x 1");
    expect_eq(solve({{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}, {13, 14, 15, 16}}),
              vector<vector<int>>{{13, 9, 5, 1}, {14, 10, 6, 2}, {15, 11, 7, 3},
                                  {16, 12, 8, 4}},
              "4 x 4");
    return testing::finish();
}

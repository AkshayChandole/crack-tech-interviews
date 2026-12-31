// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<vector<int>> matrix) {
    return Solution().spiralOrder(matrix);
}

int main() {
    expect_eq(solve({{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}),
              vector<int>{1, 2, 3, 6, 9, 8, 7, 4, 5}, "square");
    expect_eq(solve({{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}),
              vector<int>{1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7}, "wide");
    expect_eq(solve({{1, 2}, {3, 4}, {5, 6}, {7, 8}}),
              vector<int>{1, 2, 4, 6, 8, 7, 5, 3}, "tall");
    expect_eq(solve({{1, 2, 3}}), vector<int>{1, 2, 3}, "single row");
    expect_eq(solve({{1}, {2}, {3}}), vector<int>{1, 2, 3}, "single column");
    expect_eq(solve({{7}}), vector<int>{7}, "single cell");
    return testing::finish();
}

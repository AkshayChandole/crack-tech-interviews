// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<vector<int>> solve(int numRows) { return Solution().generate(numRows); }

int main() {
    expect_eq(solve(5),
              vector<vector<int>>{{1}, {1, 1}, {1, 2, 1}, {1, 3, 3, 1}, {1, 4, 6, 4, 1}},
              "five rows");
    expect_eq(solve(1), vector<vector<int>>{{1}}, "one row");
    expect_eq(solve(2), vector<vector<int>>{{1}, {1, 1}}, "two rows");
    vector<vector<int>> thirty = solve(30);
    expect_eq((int)thirty.size(), 30, "thirty rows");
    expect_eq(thirty[29][14], 77558760, "largest entry");
    return testing::finish();
}

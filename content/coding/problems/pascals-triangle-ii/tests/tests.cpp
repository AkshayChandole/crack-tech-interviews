// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(int rowIndex) { return Solution().getRow(rowIndex); }

int main() {
    expect_eq(solve(3), vector<int>{1, 3, 3, 1}, "row 3");
    expect_eq(solve(0), vector<int>{1}, "row 0");
    expect_eq(solve(1), vector<int>{1, 1}, "row 1");
    expect_eq(solve(4), vector<int>{1, 4, 6, 4, 1}, "row 4");
    vector<int> last = solve(33);
    expect_eq((int)last.size(), 34, "row 33 length");
    expect_eq(last[16], 1166803110, "row 33 middle");
    expect_eq(last[33], 1, "row 33 end");
    return testing::finish();
}

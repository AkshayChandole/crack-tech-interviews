// Shared by every C++ approach; see scripts/test-solutions.mjs.

long long solve(int r, int c) { return Solution().pascalValue(r, c); }

int main() {
    expect_eq(solve(5, 3), 6LL, "middle of row 5");
    expect_eq(solve(1, 1), 1LL, "top");
    expect_eq(solve(6, 1), 1LL, "first column");
    expect_eq(solve(6, 6), 1LL, "last column");
    expect_eq(solve(7, 3), 15LL, "row 7");
    expect_eq(solve(30, 15), 77558760LL, "largest entry");
    return testing::finish();
}

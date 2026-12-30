// Shared by every C++ approach; see scripts/test-solutions.mjs.

int solve(const string& s) { return Solution().lengthOfLongestSubstring(s); }

int main() {
    expect_eq(solve("abcabcbb"), 3, "example 1");
    expect_eq(solve("bbbbb"), 1, "example 2");
    expect_eq(solve("pwwkew"), 3, "example 3");
    expect_eq(solve(""), 0, "empty string");
    expect_eq(solve(" "), 1, "single space");
    expect_eq(solve("dvdf"), 3, "restart inside the window");
    expect_eq(solve("abba"), 2, "left must not move backwards");
    expect_eq(solve("tmmzuxt"), 5, "repeat outside the window");
    expect_eq(solve("a1 !a1 !"), 4, "digits, symbols, and spaces");

    string printable;
    for (char c = ' '; c <= '~'; c++) printable += c;
    string repeated;
    for (int i = 0; i < 50; i++) repeated += printable;
    expect_eq(solve(repeated), 95, "every printable character");
    return testing::finish();
}

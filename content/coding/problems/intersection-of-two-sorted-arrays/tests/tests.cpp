// Shared by every C++ approach; see scripts/test-solutions.mjs.

vector<int> solve(vector<int> a, vector<int> b) {
    return Solution().sortedIntersection(a, b);
}

int main() {
    expect_eq(solve({1, 2, 2, 3, 3, 4}, {2, 2, 3, 5}), vector<int>{2, 2, 3},
              "example 1");
    expect_eq(solve({1, 2, 3}, {4, 5}), vector<int>{}, "no overlap");
    expect_eq(solve({5, 5, 5}, {5}), vector<int>{5}, "smaller count wins");
    expect_eq(solve({-3, 0, 7}, {-3, 7}), vector<int>{-3, 7}, "negatives");
    vector<int> evens, all;
    for (int i = 0; i < 4000; i++) {
        all.push_back(i);
        if (i % 2 == 0) evens.push_back(i);
    }
    expect_eq(solve(all, evens), evens, "large input");
    return testing::finish();
}

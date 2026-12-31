// Prepended to every C++ solution when it is tested (scripts/test-solutions.mjs),
// like LeetCode's own environment: standard headers and `using namespace std`,
// so solution files contain only the Solution class readers see on the page.
#pragma once

#include <algorithm>
#include <array>
#include <climits>
#include <cmath>
#include <cstdint>
#include <deque>
#include <functional>
#include <iostream>
#include <limits>
#include <map>
#include <numeric>
#include <queue>
#include <random>
#include <set>
#include <sstream>
#include <stack>
#include <string>
#include <tuple>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

using namespace std;

namespace testing {

inline int checks = 0;
inline int failures = 0;

inline string show(const string& value) { return "\"" + value + "\""; }
inline string show(bool value) { return value ? "true" : "false"; }

template <class T>
string show(const T& value);

template <class T>
string show(const vector<T>& values) {
  string out = "[";
  for (size_t i = 0; i < values.size(); ++i) {
    if (i > 0) out += ", ";
    out += show(values[i]);
  }
  return out + "]";
}

template <class T>
string show(const T& value) {
  ostringstream out;
  out << value;
  return out.str();
}

template <class Actual, class Expected>
void expect_eq(const Actual& actual, const Expected& expected,
               const string& label) {
  ++checks;
  if (actual == expected) return;
  ++failures;
  cerr << "  ✗ " << label << ": expected " << show(expected) << ", got "
       << show(actual) << "\n";
}

// Call at the end of main: prints a summary and returns the exit code.
inline int finish() {
  cout << "  " << (checks - failures) << "/" << checks << " checks passed\n";
  return failures == 0 ? 0 : 1;
}

}  // namespace testing

using testing::expect_eq;

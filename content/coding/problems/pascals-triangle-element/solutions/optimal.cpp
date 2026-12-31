class Solution {
public:
    long long pascalValue(int r, int c) {
        int n = r - 1, k = min(c - 1, (r - 1) - (c - 1));  // C(n, k) = C(n, n - k).
        long long value = 1;
        for (int i = 0; i < k; i++) {
            value = value * (n - i) / (i + 1);  // Stays exact: value is C(n, i + 1).
        }
        return value;
    }
};

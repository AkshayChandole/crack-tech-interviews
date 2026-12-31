class Solution {
public:
    long long pascalValue(int r, int c) {
        vector<long long> row = {1};
        for (int i = 1; i < r; i++) {
            row.push_back(1);
            for (int j = i - 1; j >= 1; j--) row[j] += row[j - 1];
        }
        return row[c - 1];
    }
};

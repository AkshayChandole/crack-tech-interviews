class Solution {
public:
    vector<vector<int>> generate(int numRows) {
        vector<vector<int>> triangle;
        for (int r = 0; r < numRows; r++) {
            vector<int> row;
            for (int c = 0; c <= r; c++) {
                row.push_back(binomial(r, c));
            }
            triangle.push_back(row);
        }
        return triangle;
    }

private:
    // C(r, c) = product of (r - i) / (i + 1); each partial result is an integer.
    int binomial(int r, int c) {
        long long value = 1;
        for (int i = 0; i < c; i++) {
            value = value * (r - i) / (i + 1);
        }
        return (int)value;
    }
};

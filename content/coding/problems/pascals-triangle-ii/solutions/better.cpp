class Solution {
public:
    vector<int> getRow(int rowIndex) {
        vector<int> row = {1};
        for (int r = 1; r <= rowIndex; r++) {
            row.push_back(1);
            // Right to left, so row[c - 1] still holds the previous row's value.
            for (int c = r - 1; c >= 1; c--) {
                row[c] += row[c - 1];
            }
        }
        return row;
    }
};

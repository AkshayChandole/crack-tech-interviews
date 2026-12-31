class Solution {
public:
    vector<vector<int>> generate(int numRows) {
        vector<vector<int>> triangle = {{1}};
        for (int r = 1; r < numRows; r++) {
            const vector<int>& prev = triangle.back();
            vector<int> row = {1};
            for (int c = 1; c < r; c++) {
                row.push_back(prev[c - 1] + prev[c]);  // The two entries above.
            }
            row.push_back(1);
            triangle.push_back(row);
        }
        return triangle;
    }
};

class Solution {
public:
    vector<int> getRow(int rowIndex) {
        vector<vector<int>> triangle = {{1}};
        for (int r = 1; r <= rowIndex; r++) {
            const vector<int>& prev = triangle.back();
            vector<int> row = {1};
            for (int c = 1; c < r; c++) row.push_back(prev[c - 1] + prev[c]);
            row.push_back(1);
            triangle.push_back(row);
        }
        return triangle.back();
    }
};

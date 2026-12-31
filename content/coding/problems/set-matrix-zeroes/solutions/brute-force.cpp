class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        int m = matrix.size(), n = matrix[0].size();
        vector<vector<int>> original = matrix;  // Read zeros from the untouched copy.
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (original[i][j] != 0) continue;
                for (int c = 0; c < n; c++) matrix[i][c] = 0;
                for (int r = 0; r < m; r++) matrix[r][j] = 0;
            }
        }
    }
};

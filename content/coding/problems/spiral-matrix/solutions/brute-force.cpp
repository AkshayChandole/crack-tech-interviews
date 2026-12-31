class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        int m = matrix.size(), n = matrix[0].size();
        vector<vector<bool>> visited(m, vector<bool>(n, false));
        const int dr[4] = {0, 1, 0, -1};  // Right, down, left, up.
        const int dc[4] = {1, 0, -1, 0};
        vector<int> result;
        int r = 0, c = 0, d = 0;
        for (int step = 0; step < m * n; step++) {
            result.push_back(matrix[r][c]);
            visited[r][c] = true;
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || visited[nr][nc]) {
                d = (d + 1) % 4;  // Hit a wall: turn clockwise.
                nr = r + dr[d];
                nc = c + dc[d];
            }
            r = nr;
            c = nc;
        }
        return result;
    }
};

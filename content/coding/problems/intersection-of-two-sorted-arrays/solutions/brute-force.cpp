class Solution {
public:
    vector<int> sortedIntersection(vector<int>& a, vector<int>& b) {
        vector<bool> used(b.size(), false);
        vector<int> result;
        for (int x : a) {
            for (int j = 0; j < (int)b.size(); j++) {
                if (!used[j] && b[j] == x) {
                    used[j] = true;  // Each element of b matches once.
                    result.push_back(x);
                    break;
                }
                if (b[j] > x) break;  // Sorted: no match further right.
            }
        }
        return result;
    }
};

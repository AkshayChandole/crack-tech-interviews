class Solution {
public:
    vector<int> sortedIntersection(vector<int>& a, vector<int>& b) {
        vector<int> result;
        int i = 0, j = 0;
        while (i < (int)a.size() && j < (int)b.size()) {
            if (a[i] < b[j]) {
                i++;  // a[i] has no partner left in b.
            } else if (a[i] > b[j]) {
                j++;
            } else {
                result.push_back(a[i]);
                i++;
                j++;
            }
        }
        return result;
    }
};

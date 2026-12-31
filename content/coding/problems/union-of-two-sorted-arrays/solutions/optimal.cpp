class Solution {
public:
    vector<int> sortedUnion(vector<int>& a, vector<int>& b) {
        vector<int> result;
        auto add = [&](int x) {
            // The output is sorted, so a duplicate always matches the last value.
            if (result.empty() || result.back() != x) result.push_back(x);
        };
        int i = 0, j = 0;
        while (i < (int)a.size() && j < (int)b.size()) {
            if (a[i] <= b[j]) {
                add(a[i++]);
            } else {
                add(b[j++]);
            }
        }
        while (i < (int)a.size()) add(a[i++]);
        while (j < (int)b.size()) add(b[j++]);
        return result;
    }
};

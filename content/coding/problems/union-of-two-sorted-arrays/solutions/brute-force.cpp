class Solution {
public:
    vector<int> sortedUnion(vector<int>& a, vector<int>& b) {
        set<int> values(a.begin(), a.end());  // Sorted and distinct.
        values.insert(b.begin(), b.end());
        return vector<int>(values.begin(), values.end());
    }
};

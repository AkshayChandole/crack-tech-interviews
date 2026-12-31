class Solution {
public:
    vector<int> findErrorNums(vector<int>& nums) {
        int n = nums.size(), duplicate = -1, missing = -1;
        vector<int> count(n + 1, 0);
        for (int x : nums) count[x]++;
        for (int v = 1; v <= n; v++) {
            if (count[v] == 2) duplicate = v;
            if (count[v] == 0) missing = v;
        }
        return {duplicate, missing};
    }
};

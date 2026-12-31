class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        set<vector<int>> all;  // Every distinct permutation, in lexicographic order.
        vector<int> current;
        vector<bool> used(nums.size(), false);
        generate(nums, used, current, all);

        auto it = all.find(nums);
        ++it;
        nums = (it == all.end()) ? *all.begin() : *it;  // Wrap around after the last.
    }

private:
    void generate(const vector<int>& nums, vector<bool>& used, vector<int>& current,
                  set<vector<int>>& all) {
        if (current.size() == nums.size()) {
            all.insert(current);
            return;
        }
        for (size_t i = 0; i < nums.size(); i++) {
            if (used[i]) continue;
            used[i] = true;
            current.push_back(nums[i]);
            generate(nums, used, current, all);
            current.pop_back();
            used[i] = false;
        }
    }
};

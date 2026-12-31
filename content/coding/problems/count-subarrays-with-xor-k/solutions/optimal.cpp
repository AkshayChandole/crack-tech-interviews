class Solution {
public:
    long long subarraysWithXorK(vector<int>& nums, int k) {
        unordered_map<int, int> seen{{0, 1}};  // The empty prefix.
        int prefix = 0;
        long long count = 0;  // Can exceed 32 bits.
        for (int x : nums) {
            prefix ^= x;
            auto it = seen.find(prefix ^ k);  // earlier ^ prefix == k  ⇔  earlier == prefix ^ k
            if (it != seen.end()) count += it->second;
            seen[prefix]++;
        }
        return count;
    }
};

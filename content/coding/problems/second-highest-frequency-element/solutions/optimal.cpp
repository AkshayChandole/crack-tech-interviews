class Solution {
public:
    int secondMostFrequentElement(vector<int>& nums) {
        unordered_map<int, int> count;
        for (int x : nums) count[x]++;

        int maxCount = 0;
        for (auto& [value, c] : count) maxCount = max(maxCount, c);

        int answer = -1, secondCount = 0;
        for (auto& [value, c] : count) {
            if (c < maxCount && (c > secondCount || (c == secondCount && value < answer))) {
                answer = value;  // Best value among counts below the maximum.
                secondCount = c;
            }
        }
        return answer;
    }
};

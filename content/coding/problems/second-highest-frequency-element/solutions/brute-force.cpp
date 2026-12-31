class Solution {
public:
    int secondMostFrequentElement(vector<int>& nums) {
        int maxCount = 0;
        for (int x : nums) maxCount = max(maxCount, countOf(nums, x));

        int answer = -1, secondCount = 0;
        for (int x : nums) {
            int c = countOf(nums, x);
            if (c < maxCount && (c > secondCount || (c == secondCount && x < answer))) {
                answer = x;  // Best value among counts below the maximum.
                secondCount = c;
            }
        }
        return answer;
    }

private:
    int countOf(const vector<int>& nums, int value) {
        int count = 0;
        for (int y : nums) {
            if (y == value) count++;
        }
        return count;
    }
};

class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        vector<int> first(nums1.begin(), nums1.begin() + m);
        int i = 0, j = 0, k = 0;
        while (i < m && j < n) {
            nums1[k++] = first[i] <= nums2[j] ? first[i++] : nums2[j++];
        }
        while (i < m) nums1[k++] = first[i++];
        while (j < n) nums1[k++] = nums2[j++];
    }
};

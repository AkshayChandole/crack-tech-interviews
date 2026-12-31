class Solution {
public:
    vector<int> getRow(int rowIndex) {
        vector<int> row = {1};
        long long value = 1;  // 64-bit: the product overflows int before dividing.
        for (int c = 1; c <= rowIndex; c++) {
            value = value * (rowIndex - c + 1) / c;  // Multiply first: exact division.
            row.push_back((int)value);
        }
        return row;
    }
};

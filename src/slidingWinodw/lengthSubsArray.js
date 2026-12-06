class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {

        let length = 0;

        let subArray = [];

        for (let i = 0; i < s.length; i++) {
            while (subArray.includes(s[i])) {
                subArray.shift();
            }
            subArray.push(s[i])
            if (subArray.length > length) {
                length = subArray.length;
            }
        }
        return length;

    }

}


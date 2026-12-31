class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const set = new Set(nums);
        let longest = 0;

        for (const num of set) {
            if (set.has(num - 1)) continue;

            let len = 1;
            let curr = num;

            while (set.has(curr + 1)) {
                len++;
                curr++;
            }

            longest = Math.max(longest, len);
        }

        return longest;
    }
}

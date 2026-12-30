class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        // key=num, val=index
        const seen: { [key: string]: number } = {};

        for (let i = 0; i < nums.length; i++) {
            const complement = target - nums[i];
            if (seen[complement] !== undefined) {
                return [i, seen[complement]];
            }
            seen[nums[i]] = i;
        }

        return [];
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freqMap = new Map<number, number>();
        const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
        const result: number[] = [];

        for (const num of nums) {
            freqMap.set(num, (freqMap.get(num) ?? 0) + 1);
        }

        for (const [num, count] of freqMap) {
            buckets[count].push(num);
        }

        for (let i = buckets.length-1; i > 0; i--) {
            for (const num of buckets[i]) {
                result.push(num);
                if (result.length === k) return result;
            }
        }

        return result;
    }
}

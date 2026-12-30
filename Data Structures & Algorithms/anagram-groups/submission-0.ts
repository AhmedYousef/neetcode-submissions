class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groups: { [signature: string]: string[] } = {};

        for (const word of strs) {
            const letterCounts = new Int32Array(26);

            for (const letter of word) {
                const index = letter.charCodeAt(0) - "a".charCodeAt(0);
                letterCounts[index]++;
            }

            const signature = letterCounts.join(",");

            if (groups[signature] === undefined) {
                groups[signature] = [];
            }
            groups[signature].push(word);
        }

        return Object.values(groups);
    }
}

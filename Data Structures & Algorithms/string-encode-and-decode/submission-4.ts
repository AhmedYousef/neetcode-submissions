class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encoded = "";
        for (const str of strs) {
            encoded += str.length + "#" + str;
        }
        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let i = 0;
        let decoded = [];

        while (i < str.length) {
            //"5#hello5#world"
            //"10#helloworld"
            const hash = str.indexOf("#", i);
            const strLen = Number(str.slice(i, hash));
            const start = hash + 1;

            decoded.push(str.slice(start, start + strLen));
            i = start + strLen;
        }

        return decoded;
    }
}

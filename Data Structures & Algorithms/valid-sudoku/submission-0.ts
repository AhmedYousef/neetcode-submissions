class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rows = new Map<number, Set<string>>();
        const cols = new Map<number, Set<string>>();
        const sqrs = new Map<string, Set<string>>();

        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c] === ".") continue;

                if (!rows.has(r)) rows.set(r, new Set<string>());
                if (rows.get(r).has(board[r][c])) return false;
                rows.get(r).add(board[r][c]);

                if (!cols.has(c)) cols.set(c, new Set<string>());
                if (cols.get(c).has(board[r][c])) return false;
                cols.get(c).add(board[r][c]);

                const key = `${Math.floor(r / 3)},${Math.floor(c / 3)}`;
                if (!sqrs.has(key)) sqrs.set(key, new Set<string>());
                if (sqrs.get(key).has(board[r][c])) return false;
                sqrs.get(key).add(board[r][c]);
            }
        }

        return true;
    }
}

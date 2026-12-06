class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let sub = [];

        let map = {
            "+": (a, b) => a + b,
            "-": (a, b) => b - a,
            "*": (a, b) => a * b,
            "/": (a, b) => Math.trunc(b / a),
        };

        for (let i = 0; i < tokens.length; i++) {
            if (map[tokens[i]]) {
                let a = Number(sub.pop());
                let b = Number(sub.pop());
                let result = map[tokens[i]](a, b)
                sub.push(result);
            }
            else {
                sub.push(Number(tokens[i]))
            }
        }

        return sub[0];
    }
}

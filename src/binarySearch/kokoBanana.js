//brute force

class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {

        for (let i = 1; i <= Math.max(...piles); i++) {

            let totalHours = piles.reduce((acc, curr) => acc + Math.ceil(curr / i), 0)

            if (totalHours <= h) {
                return i;
            }

        }

    }
}


//optimize

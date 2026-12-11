function letterCombinations(input_digit) {
  if (!input_digit || input_digit.length === 0) return [];

  const map = ["0", "1", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"];
  const ans = [];

  function backtrack(index, current) {
    if (index === input_digit.length) {
      ans.push(current);
      return;
    }
    const letters = map[Number(input_digit[index])];
    for (let i = 0; i < letters.length; i++) {
      backtrack(index + 1, current + letters[i]);
    }
  }

  backtrack(0, "");
  return ans.sort();          // ← guarantees lexicographic order
}

module.exports = letterCombinations;
function letterCombinations(input_digit) {
  //Complete the function
	let map=["0","1","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"];
	let ans=[];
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
	return ans;
}

module.exports = letterCombinations;

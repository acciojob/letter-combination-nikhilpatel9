function letterCombinations(input_digit) {
  //Complete the function
	let arr=["0","1","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"];
	let ans=[];
	for(let i=0;i<arr[Number(input_digit[0])].length;i++){
		let str=arr[Number(input_digit[0])][i];
		for(let j=0;j<arr[Number(input_digit[1])].length;j++){
			str+=arr[Number(input_digit[1])][j];
		}
		ans.push(str);
	}
	return ans;
}

module.exports = letterCombinations;

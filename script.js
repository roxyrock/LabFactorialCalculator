let num = 5;
let factorial = 1;

function factorialCalculator(num){
  let result = 1;
  do{
    result *= num;
    num--;
  }
  while(num >=1);
  return result;
}

factorial = factorialCalculator(num);
let resultMsg = `Factorial of ${num} is ${factorial}`;
console.log(resultMsg);
const factorial = (num) => {
  if (num < 0) {
    console.log("Negative number is not defined");
  }

  if (num === 1 || num === 0) {
    return 1;
  }

  return num * factorial(num - 1);
};
console.log("factorial number", factorial(5));

// method-2

const factorialNum = (num) => {
  let result = 1;

  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  console.log("factorial is ", result);
};

factorialNum(6);

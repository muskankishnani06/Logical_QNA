// method-1

const num = 25;
const checkNum = (num) => {
  if (num % 2 === 0) {
    console.log(num, "The number is even");
  } else {
    console.log(num, "The number is odd");
  }
};
checkNum(num);

// method-2

const checkNumber = (num) => {
  if (num % 2 === 0) {
    console.log(num, "The number is even");
  } else {
    console.log(num, "The number is odd");
  }
};
checkNumber(8);

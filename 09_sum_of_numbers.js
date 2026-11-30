// method-1

const num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const total = (num) => {
  let sum = 0;

  for (let i = 0; i < num.length; i++) {
    sum += num[i];
  }

  console.log("sum is", sum);
};
total(num);

// method-2

const sum = num.reduce((acc, curr) => {
  acc += curr;
  return acc;
});

console.log("sum is", sum);

// method-3

const findSum = (num) => {
  let sum = 0;

  for (let i of num) {
    sum += i;
  }

  console.log("sum is", sum);
};

findSum(num);

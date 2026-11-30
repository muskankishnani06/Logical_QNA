// method-1

const num = [5, 7, 6, 1, 4, 8, 6, 4, 3];

const smallNum = Math.min(...num);

console.log("Smallest Number is", smallNum);

// meethod-2

const findSmallNum = num.reduce((acc, curr) => {
  if (curr < acc) {
    acc = curr;
  }

  return acc;
});

console.log("smallest number", findSmallNum);

// method-3

const FindSmall = (num) => {
  if (num.length === 0) {
    console.log("array is empty");
    return;
  }
  let SmallestNum = num[0];

  for (let i = 1; i < num.length; i++) {
    if (num[i] < SmallestNum) {
      SmallestNum = num[i];
    }
  }

  console.log("smallest number is the", SmallestNum);
};

FindSmall(num);

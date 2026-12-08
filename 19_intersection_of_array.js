// method-1

const num1 = [10, 20, 30, 40, 50];
const num2 = [60, 30, 50, 10, 100];

const intersection = (num1, num2) => {
  const uniqueValue = new Set(num2);

  const match = num1.filter((value) => uniqueValue.has(value));

  console.log("matched value", match);
};

intersection(num1, num2);

// method-2

const intersectionVal = (num1, num2) => {
  const matchedNum = [];

  for (let i = 0; i < num1.length; i++) {
    for (let j = 0; j < num2.length; j++) {
      if (num1[i] === num2[j]) {
        matchedNum.push(num1[i]);
        break;
      }
    }
  }

  console.log("matched num", matchedNum);
};
intersection(num1, num2);

// method-3

const intersectionNum = (num1, num2) => {
  const matchedVal = num1.filter((val) => num2.includes(val));

  console.log("matched value", matchedVal);
};

intersectionNum(num1, num2);

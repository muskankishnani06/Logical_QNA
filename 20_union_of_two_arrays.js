// method-1

const num1 = [10, 20, 30, 40, 50, 60, 70, 80];
const num2 = [20, 80, 50, 60, 40, 70, 100, 80];

const uniqArr = (num1, num2) => {
  const mergeArray = [...num1, ...num2];

  console.log("merge array", mergeArray);

  let uniqArr = [];

  uniqArr = [...new Set(mergeArray)];

  console.log("uniq array", uniqArr);
};

uniqArr(num1, num2);

// method-2

const unionArr = (num1, num2) => {
  let unionArr = [];
  let joinArr = [];
  let count = {};

  for (let i of num1) {
    joinArr.push(i);
  }

  for (let j of num2) {
    joinArr.push(j);
  }

  for (let i = 0; i < joinArr.length; i++) {
    let val = joinArr[i];
    if (count[val]) {
      count[val] = count[val] + 1;
    } else {
      count[val] = 1;
    }
  }
  for (let key in count) {
    unionArr.push(Number(key));
  }

  console.log("union arr", unionArr);
};

unionArr(num1, num2);

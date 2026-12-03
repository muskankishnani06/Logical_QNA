// method-1

const num = [1, 2, 5, 4, 7, 9, 6, 5, 2, 5, 1, 6, 6, 8, 9, 5, 4];

const countFreq = (num) => {
  let count = {};

  for (let n of num) {
    if (count[n]) {
      count[n] = count[n] + 1;
    } else {
      count[n] = 1;
    }
  }

  console.log("count", count);
};
countFreq(num);

// method-2

const countFreqNumber = (num) => {
  let count = {};

  for (let i = 0; i < num.length; i++) {
    let val = num[i];

    if (count[val]) {
      count[val] += 1;
    } else {
      count[val] = 1;
    }
  }

  console.log("count using loop", count);
};
countFreqNumber(num);

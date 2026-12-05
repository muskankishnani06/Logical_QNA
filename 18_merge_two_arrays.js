const arr1 = [10, 20, 30, 40, 50, 60];
const arr2 = [70, 80, 90, 100, 110];

const mergeArray = (a, b) => {
  console.log("merge array", a.concat(b));
};

mergeArray(arr1, arr2);

// method-2

const arrayMerge = (a, b) => {
  const merge = [...arr1, ...arr2];
  console.log("merge array", merge);
};

arrayMerge(arr1, arr2);

// method-3

const arraymerged = (a, b) => {
  let mergeArray = [];

  for (let i in a) {
    mergeArray.push(a[i]);
  }

  for (let j in b) {
    mergeArray.push(b[j]);
  }

  console.log("merged array", mergeArray);
};
arraymerged(arr1, arr2);

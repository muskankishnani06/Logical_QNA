// method-1

const arr = [5, 8, 6, 9, 7, 3, 2, 4, 1, 10];

arr.sort((a, b) => a - b);

console.log(arr);

// method-2

const sortedArray = (arr) => {
  const arraySort = arr.sort((a, b) => a - b);

  console.log("sorted array", arraySort);
};
sortedArray(arr);

// method-3

const num = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10];

for (let i = 0; i < num.length; i++) {
  for (let j = i + 1; j < num.length; j++) {
    if (num[i] > num[j]) {
      let temp = num[i];
      num[i] = num[j];
      num[j] = temp;
    }
  }
}
console.log(num);

// method-4

const SortNum = (num) => {
  for (let i = 0; i < num.length; i++) {
    for (let j = i + 1; j < num.length; j++) {
      if (num[i] > num[j]) {
        let temp = num[i];
        num[i] = num[j];
        num[j] = temp;
      }
    }
  }
};
console.log(num);

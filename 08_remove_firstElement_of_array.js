// method-1

const fruits = ["banana", "apple", "cherry", "chiku", "bluebarry"];

console.log("fruits before", fruits);

const removeFruit = fruits.shift();

console.log("After Removed Fruit", fruits);

// method- 2

const fruits1 = ["banana", "apple", "cherry", "chiku", "bluebarry"];

const removeFirst = (fruits1) => {
  const newArr = [];

  for (let i = 1; i < fruits1.length; i++) {
    newArr.push(fruits1[i]);
  }

  console.log("New array", newArr);
};

removeFirst(fruits1);

// method-3

const fruits2 = ["banana", "apple", "cherry", "chiku", "bluebarry"];

const remainedFruits = fruits2.slice(1);

console.log("using slice", remainedFruits);

// method-4

const fruits3 = ["banana", "apple", "cherry", "chiku", "bluebarry"];

fruits3.splice(0, 1);

console.log("splice method", fruits3);

// method-5

const fruits4 = ["banana", "apple", "cherry", "chiku", "bluebarry"];

const result = fruits4.filter((fruits4, index) => {
  return index !== 0;
});

console.log("Filter method", result);

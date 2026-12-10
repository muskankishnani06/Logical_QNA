// method-1

const word = "geekforgeeks";

const checkword = (word) => {
  const str = word.toLowerCase();

  console.log(str);

  const strToArr = str.split("");

  console.log(strToArr);

  let count = {};

  for (let i = 0; i < strToArr.length; i++) {
    let char = strToArr[i];
    if (count[char]) {
      count[char] = count[char] + 1;
    } else {
      count[char] = 1;
    }
  }

  for (let i = 0; i < strToArr.length; i++) {
    let char = strToArr[i];

    if (count[char] === 1) {
      console.log("first non-repeated character is", char);
      return;
    }
  }

  console.log("no non-repeated char found");
};

checkword(word);

// method-2

function wordcheck(str) {
  const charCount = {};

  for (let char of str) {
    charCount[char] = (charCount[char] || 0) + 1;
  }

  for (let char of str) {
    if (charCount[char] === 1) {
      return char;
    }
  }
  return null;
}
console.log(wordcheck("GeeksForGeeks"));

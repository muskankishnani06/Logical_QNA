const word = "Hi there How are you ?";

const findLargest = (word) => {
  const str = word.toLowerCase();

  const arrofStr = str.split(" ");

  console.log(arrofStr);

  let longestWord = "";

  for (let word of arrofStr) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  console.log("longest word is", longestWord);
};

findLargest(word);

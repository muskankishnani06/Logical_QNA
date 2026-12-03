// method-1

const countChar = (str, char) => {
  const arrOfStr = str.split(char);

  console.log("arrofstr", arrOfStr);

  const repeatChar = arrOfStr.length - 1;

  console.log("repeated character", char);

  console.log("occurance", repeatChar);
};

countChar("nayan", "n");

// method-2

const charCount = (str, char) => {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      count++;
    }
  }
  console.log("repeated character", char);

  console.log("occurance", count);
};

charCount("sms", "s");

// method-3

const charCounts = (str, char) => {
  const count = str.split("").filter((item) => item === char).length;

  console.log("repeated character", char);

  console.log("occurance", count);
};

charCounts("banana", "a");

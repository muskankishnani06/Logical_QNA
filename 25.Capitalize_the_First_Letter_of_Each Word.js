const word = "hi good morning";

const capitilize = (word) => {
  const str = word.split(" ");

  console.log(str);

  for (let i = 0; i < str.length; i++) {
    str[i] = str[i].charAt(0).toUpperCase() + str[i].slice(1);
  }

  console.log("capital first letter", str.join());
};
capitilize(word);

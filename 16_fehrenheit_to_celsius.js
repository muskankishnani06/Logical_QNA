// method-1

const FtoC = (f) => {
  const fahrenheit = f - (32 * 5) / 9;

  console.log("fahrenheit", fahrenheit);
};
FtoC(20);

// method-2

const fToc = (f) => f - (32 * 5) / 9;

console.log("fahrenheit",fToc(25));

// method-3

const FToC = (f) => {
  const result = f - (32 * 5) / 9;

  console.log("fahrenheit", result);
};
FToC(30);

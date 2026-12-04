// method-1

const cTof = (c) => {
  const celsius = (c * 9) / 5 + 32;

  console.log("celsius", celsius);
};
cTof(20);

// method-2

const cToF = (c) => (c * 9) / 5 + 32;
console.log("celsius", cToF(30));

// method-3

const CtoF = (c) => {
  const result = (c * 18) / 5 + 32;

  console.log("celsius", result);
};
CtoF(50);


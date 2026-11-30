const isPrime = (num) => {
  if (num <= 1) {
    return console.log(num, "is not prime number");
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return console.log(num, "is not prime Number");
    }
  }

  return console.log(num, "is prime number");
};

isPrime(7);

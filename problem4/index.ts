var sum_to_n_a = function (n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  return sum;
};

var sum_to_n_b = function (n) {
  const arr = new Array(n).fill(0).map((_, i) => i + 1);

  return arr.reduce((acc, cur) => acc + cur, 0);
};

var sum_to_n_c = function (n) {
  return (n * (n + 1)) / 2;
};

//  A=P(1+r/n)^{nt}
let p = 10000;
let r = 0.05;
let t = 3;
let n = 1;
let A = p * (1 + r / n) ** (n * t);
let CI = A - p;
console.log("The compound interest after " + t + " years is: " + CI);
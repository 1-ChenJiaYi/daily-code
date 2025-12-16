// #region
const rl = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.on("line", (line: string) => lines.push(line));
const gn = (a: string) => a.split(" ").map(Math.floor as any)[0],
  gl = (a: string, fn: Function = Math.floor) => a.split(" ").map(fn as any),
  gc = (a: string, v0: string) => a.split(v0).map(String);
const lines: Array<string> = [],
  Ans: Array<any> = [];
let _c = 0;
const Int: () => number = () => gn(lines[_c++]!) as number,
  Str = () => lines[_c++];
const ListInt = () => gl(lines[_c++]!),
  ListChar = (v0 = "") => gc(lines[_c++]!, v0),
  ListBigInt = () => gl(lines[_c++]!, BigInt);
// #endregion

const getData = (): any => {
  let n = Int(); 
  let a = ListInt(); 
  return { n, a };
};

rl.on("close", () => {
  new Array(1).fill(-1).forEach(() => main(getData()));
  console.log(Ans.join("\n"));
});

const gcd = (a: number | BigInt, b: number | BigInt): (number | BigInt) => {
  if (!b) return a; 
  return gcd(b, a % b);
};
const main = ({ n, a }) => {
  let res = new Array(n).fill(Math.floor(1e9)); 
  for (let i = 0, j = n - 1, f = 0, tl = 0; i < n; ++ i, -- j ) {
    f = gcd(f, a[i]); 
    tl = gcd(tl, a[j]);
    res[i] = Math.min(res[i], f); 
    res[n - 1 - i] = Math.min(res[n - 1 - i], tl); 
  } 
  Ans.push(res.reduce((pre, cur) => pre + cur, 0) - res[0]);
}; 
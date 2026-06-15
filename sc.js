export function add(str) {
  const regex = /^\/\/((?:\[[^\]]+\])+)\n(.*)$/;
  if (str === "") {
    return 0;
  }
  if (regex.test(str)) {
    const matches = str.match(regex);
    const delimiters = [...matches[1].matchAll(/\[([^\]]+)\]/g)]
      .map(m => m[1]);
    str = matches[2];
    for (const delimiter of delimiters) {
      str = str.replace(new RegExp(`\\${delimiter}`, "g"), ",");
    }
  }
  str = str.replace(/\n/g, ",");
  const numbers = str.split(",");
  const negativeNumbers = numbers.filter(n => parseInt(n) < 0);
  if (negativeNumbers.length > 0) {
    throw new Error(`Negative numbers not allowed : ${negativeNumbers.join(", ")}`);
  }
  const filteredNumbers = numbers.filter(n => parseInt(n) <= 1000);
  return filteredNumbers.reduce((acc, curr) => acc + parseInt(curr), 0);
}
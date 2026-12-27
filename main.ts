const fs = require("fs");

const inputName = fs.readdirSync("/input")[0];
const input = fs.readFileSync("/input/" + inputName);
const inputLength = input.length;
const stack = new Uint8Array(40000);
let depth = 0;
let balanced = true;
const results = [];
for (let index = 0; index < inputLength; index++) {
  const byte = input[index];
  if (byte === 10) {
    results.push(balanced && depth === 0 ? "true" : "false");
    depth = 0;
    balanced = true;
  } else if (balanced) {
    if (byte === 40) stack[depth++] = 41;
    else if (byte === 91) stack[depth++] = 93;
    else if (byte === 123) stack[depth++] = 125;
    else if (byte === 41 || byte === 93 || byte === 125) {
      if (depth === 0 || stack[--depth] !== byte) balanced = false;
    }
  }
}
fs.writeFileSync(
  "/output/" + inputName.slice(0, -3) + ".out",
  results.join("\n") + "\n"
);

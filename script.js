function stringChop(str, size) {
  // If str is null → return empty array
  if (str === null) return [];

  // Convert size from prompt (string) to number
  size = Number(size);

  // Final result array
  let result = [];

  // Loop through the string in steps of size
  for (let i = 0; i < str.length; i += size) {
    result.push(str.slice(i, i + size));
  }

  return result;
}

// Do not change the code below




const str = prompt("Enter String.");
const size = prompt("Enter Chunk Size.");
alert(JSON.stringify(stringChop(str, size)));


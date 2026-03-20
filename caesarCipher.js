const shift = Number(process.argv[2]);
const text = process.argv.slice(3).join(" ");

if (!process.argv[2] || !text) {
  console.log("Please write: shift number and text");
} else {
  let result = "";

  for (let i = 0; i < text.length; i++) {
    let code = text.charCodeAt(i);

    if (code >= 97 && code <= 122) {
      let newCode = ((code - 97 + shift) % 26 + 26) % 26 + 97;
      result += String.fromCharCode(newCode);
    } else if (code >= 65 && code <= 90) {
      let newCode = ((code - 65 + shift) % 26 + 26) % 26 + 65;
      result += String.fromCharCode(newCode);
    } else {
      result += text[i];
    }
  }

  console.log(result);
}
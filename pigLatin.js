const words = process.argv.slice(2);

if (words.length === 0) {
  console.log("Please enter one or more words");
} else {
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i].toLowerCase();
    let firstLetter = word[0];

    if (
      firstLetter === "a" ||
      firstLetter === "e" ||
      firstLetter === "i" ||
      firstLetter === "o" ||
      firstLetter === "u"
    ) {
      result.push(word + "way");
    } else {
      result.push(word.slice(1) + firstLetter + "ay");
    }
  }

  console.log(result.join(" "));
}
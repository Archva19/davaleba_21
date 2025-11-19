// 1.

const strArr1 = [
  "react",
  "javascript",
  "python",
  "java",
  "ruby",
  "css",
  "html",
  "golang",
];

strArr1
  .filter((word) => word.length > 6)
  .map((word) => `${word} is cool`)
  .forEach((word) => console.log(word));

// 2.

const strArr2 = [
  "apple",
  "hello",
  "world",
  "javascript",
  "code",
  "education",
  "programming",
  "dog",
];

function countVowels(text) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (vowels.includes(text[i])) {
      count++;
    }
  }
  return count;
}

const newArr2 = strArr2
  .filter((word) => countVowels(word) > 3)
  .map((word) => `${word} (${countVowels(word)} vowels)`);

console.log(newArr2);

// 3.

const strArr3 = [
  "racecar",
  "hello",
  "level",
  "world",
  "madam",
  "javascript",
  "civic",
  "test",
];

function isPalindrome(word) {
  let reversed = "";
  for (let i = word.length - 1; i >= 0; i--) {
    reversed += word[i];
  }
  return reversed === word;
}

strArr3
  .filter((word) => isPalindrome(word))
  .forEach((word) => console.log(word));

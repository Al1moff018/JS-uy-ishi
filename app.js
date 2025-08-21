let i = 1;
while (i <= 10) {
  console.log(i);
  i++;
}
let j = 10;
while (j >= 1) {
  console.log(j);
  j--;
}
let k = 1, sum = 0;
while (k <= 100) {
  sum = sum + k;
  k++;
}
console.log("Yig'indi:", sum);
let n = 5;
let fact = 1;
let f = 1;
while (f <= n) {
  fact = fact * f;
  f++;
}
console.log(n + "! =", fact);
let str = "salom";
let reversed = "";
let idx = str.length - 1;
while (idx >= 0) {
  reversed = reversed + str[idx];
  idx--;
}
console.log(reversed);
let arr = [4, 7, 2, 9, 1];
let max = arr[0];
let m = 1;
while (m < arr.length) {
  if (arr[m] > max) {
    max = arr[m];
  }
  m++;
}
console.log("Eng katta:", max);
let a = 1;
while (a <= 50) {
  if (a % 2 === 0) {
    console.log(a);
  }
  a++;
}
let prompt = require("prompt-sync")(); 
let total = 0;
while (true) {
  let num = parseInt(prompt("Son kiriting (0 tugatadi): "));
  if (num === 0) break;
  total += num;
}
console.log("Yig‘indi:", total);
let p = 17; 
let isPrime = true;
let d = 2;
while (d < p) {
  if (p % d === 0) {
    isPrime = false;
    break;
  }
  d++;
}
console.log(p, isPrime ? "tub son" : "tub emas");
// 1. 1 dan 10 gacha sonlarni chiqaring
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 2. 10 dan 1 gacha sonlarni teskari tartibda chiqaring
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// 3. 1 dan 100 gacha sonlarni yig'indisini chiqaring
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum = sum + i;
}
console.log("Yig'indisi:", sum);

// 4. 1 dan 20 gacha juft sonlarni chiqaring
for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

// 5. 1 dan 30 gacha bo'lgan toq sonlarni chiqarib ularni yig'indisini hisoblang
let sumOdd = 0;
for (let i = 1; i <= 30; i++) {
    if (i % 2 == 1) {
        console.log(i);
        sumOdd = sumOdd + i;
    }
}
console.log("Toq sonlar yig'indisi:", sumOdd);

// 6. foydalanuvchidan son oling va uni faktorialini hisoblang
let n = 5; // masalan foydalanuvchi 5 kiritdi
let fact = 1;
for (let i = 1; i <= n; i++) {
    fact = fact * i;
}
console.log(n, "sonining faktoriali:", fact);

// 7. [3,7,2,9,4] massivining elementlari yig'indisini hisoblang
let arr = [3, 7, 2, 9, 4];
let sumArr = 0;
for (let i = 0; i < arr.length; i++) {
    sumArr = sumArr + arr[i];
}
console.log("Massiv yig'indisi:", sumArr);

// 8. Massivdagi eng katta va eng kichik sonni toping [10,-5,7,22,3]
let nums = [10, -5, 7, 22, 3];
let max = nums[0];
let min = nums[0];
for (let i = 1; i < nums.length; i++) {
    if (nums[i] > max) {
        max = nums[i];
    }
    if (nums[i] < min) {
        min = nums[i];
    }
}
console.log("Eng katta:", max);
console.log("Eng kichik:", min);

// 9. stringni teskari qilib chiqaring "salom" -> "molas"
let str = "salom";
let reversed = "";
for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
}
console.log("Teskari string:", reversed);

// 10. string ichidagi unli harflar sonini sanang "Javascript"
let text = "Javascript";
let vowels = "aeiouAEIOU";
let count = 0;
for (let i = 0; i < text.length; i++) {
    if (vowels.includes(text[i])) {
        count = count + 1;
    }
}
console.log("Unli harflar soni:", count);
console.log("1. 0 dan 10 gacha for:");
for (let i = 0; i <= 10; i = i + 1) {
  console.log(i);
}

console.log("1. 0 dan 10 gacha while:");
let a = 0;
while (a <= 10) {
  console.log(a);
  a = a + 1;
}

console.log("1. 0 dan 10 gacha do while:");
let b = 0;
do {
  console.log(b);
  b = b + 1;
} while (b <= 10);

console.log("2. 10 dan 0 gacha for:");
for (let i = 10; i >= 0; i = i - 1) {
  console.log(i);
}

console.log("2. 10 dan 0 gacha while:");
let c = 10;
while (c >= 0) {
  console.log(c);
  c = c - 1;
}

console.log("2. 10 dan 0 gacha do while:");
let d = 10;
do {
  console.log(d);
  d = d - 1;
} while (d >= 0);

console.log("3. 0 dan n gacha:");
let n = 5;
for (let i = 0; i <= n; i = i + 1) {
  console.log(i);
}

console.log("4. Karra jadvali:");
for (let i = 0; i <= 10; i = i + 1) {
  console.log(i + " × " + i + " = " + (i * i));
}

console.log("5. Juft sonlar 0-100:");
for (let i = 0; i <= 100; i = i + 2) {
  console.log(i);
}

console.log("6. Toq sonlar 0-100:");
for (let i = 1; i <= 100; i = i + 2) {
  console.log(i);
}

console.log("7. Tub sonlar 0-100:");
for (let i = 2; i <= 100; i = i + 1) {
  let tub = true;
  for (let j = 2; j < i; j = j + 1) {
    if (i % j === 0) {
      tub = false;
      break;
    }
  }
  if (tub) console.log(i);
}

console.log("8. 0-100 yig'indisi:");
let sum = 0;
for (let i = 0; i <= 100; i = i + 1) {
  sum = sum + i;
}
console.log(sum);
const countries = [
  'Albania',
  'Bolivia',
  'Canada',
  'Denmark',
  'Ethiopia',
  'Finland',
  'Germany',
  'Hungary',
  'Ireland',
  'Japan',
  'Kenya'
];

console.log("1. 5 ta tasodifiy sonlar:");
let randomNumbers = [];
for (let i = 0; i < 5; i = i + 1) {
  randomNumbers.push(Math.floor(Math.random() * 100));
}
console.log(randomNumbers);

console.log("\n2. 6 belgili tasodifiy identifikator:");
let chars = "abcdefghijklmnopqrstuvwxyz0123456789";
let randomId = "";
for (let i = 0; i < 6; i = i + 1) {
  let randomIndex = Math.floor(Math.random() * chars.length);
  randomId = randomId + chars[randomIndex];
}
console.log(randomId);

console.log("\n3. Mamlakatlar katta harflarda:");
let upperCountries = [];
for (let i = 0; i < countries.length; i = i + 1) {
  upperCountries.push(countries[i].toUpperCase());
}
console.log(upperCountries);

console.log("\n4. Yangi mamlakatlar formati:");
let newCountries = [];
for (let i = 0; i < countries.length; i = i + 1) {
  let country = countries[i];
  let code = country.slice(0, 3).toUpperCase();
  let length = country.length;
  newCountries.push([country, code, length]);
}
console.log(newCountries);

console.log("\n5. 'er' so'zini o'z ichiga olgan mamlakatlar:");
let erCountries = [];
for (let i = 0; i < countries.length; i = i + 1) {
  if (countries[i].includes('er')) {
    erCountries.push(countries[i]);
  }
}
if (erCountries.length > 0) {
  console.log(erCountries);
} else {
  console.log("Bu mamlakatlarning barchasi yersiz");
}

console.log("\n6. 'ia' bilan tugaydigan mamlakatlar:");
let iaCountries = [];
for (let i = 0; i < countries.length; i = i + 1) {
  if (countries[i].endsWith('ia')) {
    iaCountries.push(countries[i]);
  }
}
if (iaCountries.length > 0) {
  console.log(iaCountries);
} else {
  console.log("Bu mamlakatlar iasiz tugaydi");
}

console.log("\n7. Texnologiyalar ro'yxati:");
const technologies = ['HTML', "CSS", "JS", "React", "Redux", "Node", "Express", "MongoDB"];
for (let i = 0; i < technologies.length; i = i + 1) {
  console.log(technologies[i]);
}

console.log("\n8. Mevalar teskari tartibda:");
const fruits = ['banana', 'apelsin', 'mango', 'limon'];
let reversedFruits = [];
for (let i = fruits.length - 1; i >= 0; i = i - 1) {
  reversedFruits.push(fruits[i]);
}
console.log(reversedFruits);

console.log("\n9. FullStack elementlari:");
const fullStack = [
  ['HTML', 'CSS', 'JS', 'React'],
  ['Node', 'Express', 'MongoDB']
];
for (let i = 0; i < fullStack.length; i = i + 1) {
  for (let j = 0; j < fullStack[i].length; j = j + 1) {
    console.log(fullStack[i][j]);
  }
}

console.log("\n10. Massiv nusxasi:");
let countriesCopy = [];
for (let i = 0; i < countries.length; i = i + 1) {
  countriesCopy.push(countries[i]);
}
console.log("Asl massiv:", countries);
console.log("Nusxa massiv:", countriesCopy);

console.log("\n11. 'er' so'zini o'z ichiga olgan mamlakatlar:");
let erCountries2 = [];
for (let i = 0; i < countries.length; i = i + 1) {
  if (countries[i].includes('er')) {
    erCountries2.push(countries[i]);
  }
}
console.log(erCountries2);

console.log("\n12. 'r' so'zini o'z ichiga olgan mamlakatlar:");
let rCountries = [];
for (let i = 0; i < countries.length; i = i + 1) {
  if (countries[i].includes('r')) {
    rCountries.push(countries[i]);
  }
}
console.log(rCountries);

console.log("\n13. 4 belgili mamlakatlar:");
let fourLetterCountries = [];
for (let i = 0; i < countries.length; i = i + 1) {
  if (countries[i].length === 4) {
    fourLetterCountries.push(countries[i]);
  }
}
console.log(fourLetterCountries);

console.log("\n14. 2 yoki undan ortiq so'zli mamlakatlar:");
let multiWordCountries = [];
for (let i = 0; i < countries.length; i = i + 1) {
  if (countries[i].includes(' ')) {
    multiWordCountries.push(countries[i]);
  }
}
console.log(multiWordCountries);

console.log("\n15. Teskari va bosh harf bilan:");
let reversedCapCountries = [];
for (let i = countries.length - 1; i >= 0; i = i - 1) {
  let country = countries[i];
  let capitalized = country.charAt(0).toUpperCase() + country.slice(1);
  reversedCapCountries.push(capitalized);
}
console.log(reversedCapCountries);
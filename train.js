// TASK B: 
// Shunday function tuzing, u 1ta string parametrga ega bolsin, 
// hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

function countDigits(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    if (text[i] >= "0" && text[i] <= "9") {
      count++;
    }
  }

  return count;
}

console.log(countDigits("ad2a54y79wet0sfgb96")); // 8


// MITASK A
// Harf sifatida kiritilgan birinchi parametr,
// kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
// Funktsiya tuzing

// function countLetter(letter, word) {
//   let count = 0;

//   for (let i = 0; i < word.length; i++) {
//     if (word[i] === letter) {
//       count++;
//     }
//   }

//   return count === 0
//     ? "uzur, bu yerda u harf yo'q"
//     : count;
// }

// console.log(countLetter("e", "eshmat is engineer"));


// //function countDigits(text) {
  

// 21 DARS: NodeJs event loop va Callback functionni urganamiz..

/*

console.log("Jack Ma tips");

const list = [
  "be a good student", // 0-20
  "follow the right boss & make more mistakes", // 20-30
  "Start your own buisness", // 30-40
  "Do what you are good at", // 40-50
  "invest young generation", // 50-60
  "there is no work effort, just rest", // 60+
];

function maslahatBering(a, callback) {
  if (typeof a !== "number") {
    callback("insert a number", null);
  } else if (a <= 20) {
    callback(null, list[0]);
  } else if (a <= 30) {
    callback(null, list[1]);
  } else if (a <= 40) {
    callback(null, list[2]);
  } else if (a <= 50) {
    callback(null, list[3]);
  } else if (a <= 60) {
    callback(null, list[4]);
  } else {
    setTimeout(() => {
      callback(null, list[5]);
    }, 3000);
  }
}

console.log("passed here 0");

maslahatBering(25, (err, data) => {
  if (err) {
    console.log("ERROR:", err);
    return;
  }
  console.log("javob:", data);
});

console.log("Passed here 1");

*/




// 22 DARS: Asynchronous functions 

// console.log("Jack Ma maslahatlari");

// const maslahatlar = [
//   "be a good student", // 0-20
//   "follow the right boss & make more mistakes", // 20-30
//   "Start your own buisness", // 30-40
//   "Do what you are good at", // 40-50
//   "invest young generation", // 50-60
//   "there is no work effort, just rest", // 60+
// ];
// // async function 
// async function  maslahatBering(a) {
//   if (typeof a !== "number") {
//     throw new Error("insert a number");
//   } else if (a <= 20) { return maslahatlar[0];
//   } else if (a <= 30) { return maslahatlar[1];
//   } else if (a <= 40) { return maslahatlar[2];
//   } else if (a <= 50) { return maslahatlar[3];
//   } else if (a <= 60) { return maslahatlar[4];
//   } else { 
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         resolve(maslahatlar[5]);
//       }, 5000);
//     });
//   }
// }

 // then catch 
/*
console.log("passed here 0");

maslahatBering(25)
  .then((data) => {
    console.log("javob:", data);
  })
  .catch((err) => {
    console.log("ERROR:", err);
  });

console.log("passed here 1");
*/


// async function run() {
//   let javob = await maslahatBering(70);
//   console.log(javob);

//   javob = await maslahatBering(32);
//   console.log(javob);

//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();








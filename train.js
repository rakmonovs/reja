// MITACK  D : 

// Shunday function tuzing, u 2ta string parametr ega bolsin,
//  hamda agar har ikkala string bir hil harflardan iborat bolsa 
// true qaytarsin agar bir hil bulmasa false qaytarsin 




function checkContent(apple1, apple2) {
  if (apple1.length !== apple2.length) { // Uzunliklar har xil bo'lsa, harflar bir xil bo'lishi mumkin emas
    return false; // Natija false qaytariladi
  }
  const apple1Letters = apple1.split("").sort(); // Birinchi sozni harflarga ajratib alifbo tartibida tartiblaydi
  const apple2Letters = apple2.split("").sort(); // Ikkinchi sozni harflarga ajratib alifbo tartibida tartiblaydi

  for (let i = 0; i < apple1Letters.length; i++) { // Har bir harfni ketma-ket tekshiradi
    if (apple1Letters[i] !== apple2Letters[i]) { // Bir xil indeksdagi harflar farq qilsa
      return false; // So'zlarda bir xil harflar yo'q
    }
  }
  return true; // barcha harflar bir xil bo'lsa
}
console.log(checkContent("cjka", "jack")); // false


// MITASK-C
// Shunday Shop nomli class tuzing.
// Constructoriga 3 xil mahsulot: non, lagmon va cola miqdorini pass qiling.
// Classning 3 ta methodi bo'lsin: qoldiq, sotish va qabul.
// Har bir method ishga tushgan vaqtni ham log qilsin.
// MASALAN: const shop = new Shop(4, 5, 2);
// shop.qoldiq() — 4 ta non, 5 ta lagmon va 2 ta cola mavjudligini ko'rsatadi.
// shop.sotish('non', 3); shop.qabul('cola', 4); shop.qoldiq()


// class Shop { // Do'kon ma'lumotlarini boshqaruvchi klass
//   constructor(non, lagmon, cola) { // Klassdan obyekt yaratishda boshlang'ich miqdorlarni qabul qiladi
//     this.non = non; // Non miqdorini obyekt ichida saqlaydi
//     this.lagmon = lagmon; // Lagmon miqdorini obyekt ichida saqlaydi
//     this.cola = cola; // Cola miqdorini obyekt ichida saqlaydi
//   }

//   vaqt() { // Hozirgi soat va minutni qaytaruvchi method
//     const hozir = new Date(); // Tizim vaqtini oladi
//     const soat = hozir.getHours(); // Hozirgi soatni oladi
//     const minut = String(hozir.getMinutes()).padStart(2, "0"); // Minutni ikki raqamli formatga aylantiradi

//     return `${soat}:${minut}`; // Soat va minutni "20:40" ko'rinishida qaytaradi
//   }

//   qoldiq() { // Do'kondagi mavjud mahsulotlarni ko'rsatadi
//     const vaqt = this.vaqt(); // Hozirgi vaqtni oladi
//     const natija = `hozir ${vaqt}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`; // Qoldiq xabarini tayyorlaydi

//     console.log(natija); // Qoldiq xabarini terminalga chiqaradi
//     return natija; // Tayyorlangan xabarni qaytaradi
//   }

//   sotish(nom, miqdor) { // Berilgan mahsulotni sotish methodi
//     const vaqt = this.vaqt(); // Hozirgi vaqtni oladi

//     if (typeof this[nom] !== "number" || this[nom] < miqdor) { // Mahsulot mavjud emas yoki qoldiq yetarli emasligini tekshiradi
//       console.log(`hozir ${vaqt}da yetarli ${nom} mavjud emas!`); // Sotib bo'lmaslik xabarini chiqaradi
//       return; // Methodni to'xtatadi
//     }

//     this[nom] -= miqdor; // Mahsulot miqdorini sotilgan miqdorga kamaytiradi
//     console.log(`hozir ${vaqt}da ${miqdor}ta ${nom} sotildi!`); // Sotilgan mahsulot haqida xabar chiqaradi
//   }

//   qabul(nom, miqdor) { // Yangi mahsulot qabul qilish methodi
//     const vaqt = this.vaqt(); // Hozirgi vaqtni oladi

//     if (typeof this[nom] !== "number") { // Mahsulot bu yerda ilgari mavjud emasligini tekshiradi
//       this[nom] = 0; // Yangi mahsulot uchun boshlang'ich miqdorni nolga tenglaydi
//     }

//     this[nom] += miqdor; // Qabul qilingan miqdorni mahsulotga qo'shadi
//     console.log(`hozir ${vaqt}da ${miqdor}ta ${nom} qabul qilindi!`); // Qabul xabarini chiqaradi
//   }
// }

// const shop = new Shop(4, 5, 2); // 4 ta non, 5 ta lagmon va 2 ta cola bilan Shop obyektini yaratadi
// shop.qoldiq(); // Boshlang'ich qoldiqni chiqaradi
// shop.sotish("non", 3); // 3 ta nonni sotadi
// shop.qabul("cola", 4); // 4 ta cola qabul qiladi
// shop.qoldiq(); // Yangilangan qoldiqni chiqaradi






// TASK B: 
// Shunday function tuzing, u 1ta string parametrga ega bolsin, 
// hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// function countDigits(text) {
//   let count = 0;

//   for (let i = 0; i < text.length; i++) {
//     if (text[i] >= "0" && text[i] <= "9") {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb96")); // 8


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








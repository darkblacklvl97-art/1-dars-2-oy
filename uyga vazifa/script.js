// 1-----------------------------------------------------
// Soatni daqiqaga aylantirish.

// let hour = +prompt("Soatni kiriting:");
// let minute = hour * 60;

// alert(minute);



// 2-----------------------------------------------------
// Foydalanuvchining ismi va yoshini alert orqali ko'rsatish.

// let ism = prompt("Ismingizni kiriting:");
// let yosh = +prompt("Yoshingizni kiriting:");

// alert("Ismingiz: " + ism + ", yoshingiz: " + yosh);



// 3-----------------------------------------------------
// Ism, yosh va talaba o'zgaruvchilarining data type'larini aniqlash.

// let ism = "Adham";
// let yosh = 20;
// let talaba = true;

// console.log(typeof ism);
// console.log(typeof yosh);
// console.log(typeof talaba);



// 4-----------------------------------------------------
// Ikki sonning yig'indisini alert orqali chiqarish.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");

// alert(a + b);



// 5-----------------------------------------------------
// Uchta sonning o'rta arifmetigini aniqlash.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");
// let c = +prompt("Uchinchi sonni kiriting:");

// console.log((a + b + c) / 3);



// 6-----------------------------------------------------
// Ikki sonning ko'paytmasini chiqarish.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");

// console.log(a * b);



// 7-----------------------------------------------------
// Ikki sonning bo'linmasini chiqarish.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");

// if (b === 0) {
//     console.log("Nolga bo'lish mumkin emas!");
// } else {
//     console.log(a / b);
// }



// 8-----------------------------------------------------
// Ikki son kvadratlarining yig'indisini chiqarish.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");
// let aKvadrat = a ** 2;
// let bKvadrat = b ** 2;

// console.log(aKvadrat + bKvadrat);



// 9-----------------------------------------------------
// Ikki son kublarining ayirmasini chiqarish.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");
// let aKub = a ** 3;
// let bKub = b ** 3;

// console.log(aKub - bKub);



// 10-----------------------------------------------------
// Ikki son kublarining ko'paytmasini chiqarish.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");
// let aKub = a ** 3;
// let bKub = b ** 3;

// console.log(aKub * bKub);



// 2-BO'LIM. IF / ELSE SHART OPERATORLARI --------------------------



// 1-----------------------------------------------------
// Sonning musbat, manfiy yoki nol ekanligini aniqlash.

// let n = +prompt("Butun son kiriting:");

// if (n > 0) {
//     console.log("Musbat son");
// } else if (n < 0) {
//     console.log("Manfiy son");
// } else {
//     console.log("Nol");
// }



// 2-----------------------------------------------------
// Ikkita sonning kattasini aniqlash.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");

// if (a > b) {
//     console.log(a);
// } else if (b > a) {
//     console.log(b);
// } else {
//     console.log("Sonlar teng");
// }



// 3-----------------------------------------------------
// Sonning nolga teng yoki teng emasligini aniqlash.

// let n = +prompt("Butun son kiriting:");

// if (n === 0) {
//     console.log("Nolga teng");
// } else {
//     console.log("Nolga teng emas");
// }



// 4-----------------------------------------------------
// Ikkita sonning teng yoki teng emasligini aniqlash.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");

// if (a === b) {
//     console.log("Sonlar teng");
// } else {
//     console.log("Teng emas");
// }



// 5-----------------------------------------------------
// FIZZ, BUZZ yoki FIZZBUZZ chiqarish.

// let n = +prompt("Butun son kiriting:");

// if (n % 3 === 0 && n % 5 === 0) {
//     console.log("FIZZBUZZ");
// } else if (n % 3 === 0) {
//     console.log("FIZZ");
// } else if (n % 5 === 0) {
//     console.log("BUZZ");
// }



// 6-----------------------------------------------------
// Yoshga qarab haydovchilik guvohnomasiga oid xabar chiqarish.

// let age = +prompt("Yoshingizni kiriting:");

// if (age >= 18) {
//     console.log("Haydovchilik guvohnomasini olishingiz mumkin");
// } else {
//     console.log("Hali yoshsiz");
// }



// 7-----------------------------------------------------
// Hafta kuni raqamiga mos nomni chiqarish.

// let day = +prompt("1 dan 7 gacha son kiriting:");

// if (day === 1) {
//     console.log("Dushanba");
// } else if (day === 2) {
//     console.log("Seshanba");
// } else if (day === 3) {
//     console.log("Chorshanba");
// } else if (day === 4) {
//     console.log("Payshanba");
// } else if (day === 5) {
//     console.log("Juma");
// } else if (day === 6) {
//     console.log("Shanba");
// } else if (day === 7) {
//     console.log("Yakshanba");
// } else {
//     console.log("Noto'g'ri raqam");
// }



// 8-----------------------------------------------------
// Uch xonali sonning birliklar xonasi juft yoki toqligini aniqlash.

// let n = +prompt("Uch xonali butun son kiriting:");
// let digit = Math.abs(n) % 10;

// if (Math.abs(n) < 100 || Math.abs(n) > 999 || n % 1 !== 0 || isNaN(n)) {
//     console.log("Uch xonali butun son kiriting!");
// } else if (digit % 2 === 0) {
//     console.log("Juft raqam");
// } else {
//     console.log("Toq raqam");
// }



// 9-----------------------------------------------------
// Musbat sonni 1 ga oshirish, aks holda 2 ga kamaytirish.

// let n = +prompt("Butun son kiriting:");

// if (n > 0) {
//     n++;
// } else {
//     n = n - 2;
// }

// console.log(n);



// 10-----------------------------------------------------
// Uchta butun sonning nechtasi musbat ekanligini aniqlash.

// let a = +prompt("Birinchi sonni kiriting:");
// let b = +prompt("Ikkinchi sonni kiriting:");
// let c = +prompt("Uchinchi sonni kiriting:");
// let count = 0;

// if (a > 0) {
//     count++;
// }

// if (b > 0) {
//     count++;
// }

// if (c > 0) {
//     count++;
// }

// console.log(count);



// 3-BO'LIM. SIKLLAR (FOR / WHILE) --------------------------



// 1-----------------------------------------------------
// N dan kichik barcha musbat toq sonlarni chiqarish.

// let n = +prompt("Butun son kiriting:");

// for (let i = 1; i < n; i += 2) {
//     console.log(i);
// }



// 2-----------------------------------------------------
// 1 dan N gacha juft sonlar yig'indisini hisoblash.

// let n = +prompt("Butun son kiriting:");
// let summa = 0;

// for (let i = 2; i <= n; i += 2) {
//     summa = summa + i;
// }

// console.log(summa);



// 3-----------------------------------------------------
// Son raqamlarini teskari tartibda chiqarish.

// let n = +prompt("Butun son kiriting:");
// let str = String(Math.abs(n));
// let result = "";

// for (let i = str.length - 1; i >= 0; i--) {
//     result = result + str.charAt(i);
// }

// if (n < 0) {
//     result = "-" + result;
// }

// console.log(result);



// 4-----------------------------------------------------
// 1 dan N gacha barcha toq sonlarning ko'paytmasi.

// let n = +prompt("Butun son kiriting:");
// let result = 1;

// for (let i = 1; i <= n; i += 2) {
//     result = result * i;
// }

// console.log(result);



// 5-----------------------------------------------------
// 1 dan 50 gacha juft sonlarni chiqarish.

// let i = 2;

// while (i <= 50) {
//     console.log(i);
//     i += 2;
// }



// 6-----------------------------------------------------
// Hello World satridagi belgilar sonini hisoblash.

// let str = "Hello World";
// let count = 0;

// for (let i = 0; i < str.length; i++) {
//     count++;
// }

// console.log(count);



// 7-----------------------------------------------------
// Hello World satrini teskari chiqarish.

// let str = "Hello World";
// let result = "";

// for (let i = str.length - 1; i >= 0; i--) {
//     result = result + str.charAt(i);
// }

// console.log(result);



// 8-----------------------------------------------------
// 1 dan 20 gacha 3 ga karrali bo'lmagan sonlarni chiqarish.

// for (let i = 1; i <= 20; i++) {
//     if (i % 3 !== 0) {
//         console.log(i);
//     }
// }



// 9-----------------------------------------------------
// Sonni satrga aylantirib raqamlari sonini aniqlash.

// let n = +prompt("Butun son kiriting:");
// let str = String(Math.abs(n));

// console.log(str.length);



// 10-----------------------------------------------------
// charAt() yordamida a dan z gacha harflarni tartib raqami bilan chiqarish.

// let str = "abcdefghijklmnopqrstuvwxyz";

// for (let i = 0; i < str.length; i++) {
//     console.log((i + 1) + ". " + str.charAt(i));
// }



// 4-BO'LIM. ARRAY VA STRING BILAN ISHLASH --------------------------



// 1-----------------------------------------------------
// Array elementlarining o'rtacha qiymatini topish.

// let arr = [10, 20, 30, 40, 50];
// let summa = 0;

// for (let i = 0; i < arr.length; i++) {
//     summa = summa + arr[i];
// }

// console.log(summa / arr.length);



// 2-----------------------------------------------------
// Berilgan son raqamlarining yig'indisini topish.

// let n = +prompt("Butun son kiriting:");
// n = Math.abs(n);
// let summa = 0;

// while (n > 0) {
//     let digit = n % 10;
//     summa = summa + digit;
//     n = Math.floor(n / 10);
// }

// console.log(summa);



// 3-----------------------------------------------------
// Har bir so'zning bosh harfini katta harfga o'zgartirish.

// let str = "salom hammaga";
// let words = str.split(" ");

// for (let i = 0; i < words.length; i++) {
//     words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
// }

// console.log(words.join(" "));



// 4-----------------------------------------------------
// Stringdagi har bir so'zning uzunligini topish.

// let str = "salom hammaga nima gaplar qalay";
// let words = str.split(" ");
// let result = [];

// for (let i = 0; i < words.length; i++) {
//     result.push(words[i].length);
// }

// console.log(result);



// 5-----------------------------------------------------
// String ichidagi ketma-ket raqamlarni son sifatida ajratib olish.

// let str = "sa3lom55 nima";
// let result = [];
// let num = "";

// for (let i = 0; i < str.length; i++) {
//     let char = str.charAt(i);

//     if (char >= "0" && char <= "9") {
//         num = num + char;
//     } else if (num !== "") {
//         result.push(+num);
//         num = "";
//     }
// }

// if (num !== "") {
//     result.push(+num);
// }

// console.log(result);



// 6-----------------------------------------------------
// Array ichidagi obyektlarning qiymatlarini o'zgartirish.

// let students = [
//     { ism: "Ali", yosh: 18 },
//     { ism: "Vali", yosh: 20 }
// ];

// students[0].ism = "Adham";
// students[1].yosh = 21;

// console.log(students);



// 7-----------------------------------------------------
// Array ichidagi obyektlardagi sonlarning o'rta arifmetigini hisoblash.

// let students = [
//     { ism: "Ali", ball: 70 },
//     { ism: "Vali", ball: 80 },
//     { ism: "Adham", ball: 90 }
// ];

// let summa = 0;

// for (let i = 0; i < students.length; i++) {
//     summa = summa + students[i].ball;
// }

// console.log(summa / students.length);



// 8-----------------------------------------------------
// String ichida raqam bor yoki yo'qligini tekshirish.

// let str = prompt("Matn kiriting:");
// let found = false;

// if (str === null) {
//     console.log("Matn kiritilmadi");
// } else {
//     for (let i = 0; i < str.length; i++) {
//         let char = str.charAt(i);

//         if (char >= "0" && char <= "9") {
//             found = true;
//             break;
//         }
//     }

//     if (found) {
//         console.log("Raqam bor");
//     } else {
//         console.log("Raqam yo'q");
//     }
// }



// 9-----------------------------------------------------
// Arraydagi toq sonlarni olib tashlash.

// let arr = [1, 2, 3, 4, 5, 6, 7, 8];
// let result = [];

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//         result.push(arr[i]);
//     }
// }

// arr = result;
// console.log(arr);



// 10-----------------------------------------------------
// Arraydagi juft sonlarni olib tashlash.

let arr = [1, 2, 3, 4, 5, 6, 7, 8];
let result = [];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
        result.push(arr[i]);
    }
}

arr = result;
console.log(arr);






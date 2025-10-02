// ================= Bài Tập 1 =================
let price = Number(prompt("Nhập giá sản phẩm:"));
let quantity = Number(prompt("Nhập số lượng:"));
let total = price * quantity;
total -= total * 0.1;
total += total * 0.05;
console.log("Tổng hóa đơn (sau giảm giá và VAT): " + total);

// ================= Bài Tập 2 =================
let number = Number(prompt("Nhập một số:"));
if (number % 2 === 0) {
  console.log(number + " là số Chẵn");
} else {
  console.log(number + " là số Lẻ");
}

// ================= Bài Tập 3 =================
let weight = Number(prompt("Nhập cân nặng (kg):"));
let height = Number(prompt("Nhập chiều cao (m):"));
let bmi = weight / (height * height);
if (bmi < 18.5) {
  console.log("BMI = " + bmi.toFixed(2) + " → Gầy");
} else if (bmi >= 25) {
  console.log("BMI = " + bmi.toFixed(2) + " → Béo");
} else {
  console.log("BMI = " + bmi.toFixed(2) + " → Bình thường");
}

// ================= Bài Tập 4 =================
let username = prompt("Nhập username:");
let password = prompt("Nhập password:");
if (username === "admin" && password === "123") {
  console.log("Đăng nhập thành công");
} else {
  console.log("Sai tài khoản hoặc mật khẩu");
}

// ================= Bài Tập 5 =================
let year = Number(prompt("Nhập năm:"));
if (year > 0) {
  if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {
    console.log(year + " là năm nhuận");
  } else {
    console.log(year + " không phải năm nhuận");
  }
} else {
  console.log("Năm không hợp lệ!");
}

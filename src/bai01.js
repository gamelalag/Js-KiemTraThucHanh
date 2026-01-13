
function main() {
    const maxsophantu = 50;
    let numbers = [];
    let n = parseInt(prompt("Nhập số lượng phần tử khong qua 50:"));
    if (isNaN(n) || n <= 0 || n > maxsophantu) {
        console.error("Số lượng phần tử không hợp lệ");
        return;
    }
    for (let i = 0; i < n; i++) {
        let value =+(prompt(`Nhập phần tử thứ ${i + 1}:`));
        numbers.push(value);
    }
    console.log("Mảng đã nhập:", numbers.join(", "));
    const result = kiemTra(numbers);
    if (result === null) {
        console.log("Không có số nào trong mảng chia hết cho 3.");
    } else {
        console.log(`Trung bình cộng các số chia hết cho 3 là: ${result.toFixed(3)}`);
    }
}
function kiemTra(arr) {
    let sum = 0;
    let count = 0;
    for (let num of arr) {
        if (num % 3 === 0) {
            sum += num;
            count++;
        }
    }
    return count > 0 ? sum / count : null;
}
main();
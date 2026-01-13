const input = parseInt(prompt("Nhập một số nguyên dương:"));

if (sohoanhao(input)) {
    console.log(`${input} là số hoàn hảo.`);
} else {
    console.log(`${input} không phải là số hoàn hảo.`);
}
function sohoanhao(n) {
    if (n <= 1) return false;
    let sum = 1;
    let sqrtN = Math.sqrt(n);
    for (let i = 2; i <= sqrtN; i++) {
        if (n % i === 0) {
            sum += i;
            if (i !== n / i) {
                sum += n / i;
            }
        }
    }
    return sum === n;
}
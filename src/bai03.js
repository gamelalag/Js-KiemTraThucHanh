
function main() {
    let input = prompt("Nhập tháng và năm theo định dạng MM/yyyy (VD: 01/2026):");
    const regex = /^(0[1-9]|1[0-2])\/\d{4}$/;
    if (!regex.test(input)) {
        console.error("Dinh dang khong hop le vui long nhap dung ");
        return;
    }
    const parts = input.split("/");
    const month = parseInt(parts[0]);
    const year = parseInt(parts[1]);
    const days = getDaysInMonth(month, year);
    console.log(`Tháng ${month}/${year} có: ${days} ngày`);
}
function getDaysInMonth(month, year) {
    switch (month) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            return 31;
        case 4:
        case 6:
        case 9:
        case 11:
            return 30;
        case 2:
            return isLeapYear(year) ? 29 : 28;
        default:
            return 0;
    }
}
main();
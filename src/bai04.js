
class CongNhan {
    constructor(stt, hoTen, ngaySinh, diaChi, luong, chucVu) {
        this.stt = stt;
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.diaChi = diaChi;
        this.luong = luong;
        this.chucVu = chucVu;
    }
    getDetail() {
        return `${this.stt.toString().padStart(2, '0')}. ` +
            `${this.hoTen.padEnd(20)} | ` +
            `${this.ngaySinh.padEnd(12)} | ` +
            `${this.chucVu.padEnd(15)} | ` +
            `Lương: ${this.luong.toLocaleString()} VNĐ`;
    }
}

const QuanLyCongNhan = {
    danhSach: [
        new CongNhan(1, "Truong Tan A", "11/11/1997", "Quang Nam", 2000, "Thợ Chính"),
        new CongNhan(2, "Truong Tan B", "11/11/1998", "Da Nang", 2000, "Thợ Phụ"),
        new CongNhan(3, "Truong Tan C", "11/11/1999", "Hue", 2000, "Thợ Phụ"),
    ],
    hienThi() {
        console.log("================ DANH SÁCH CÔNG NHÂN PHÂN XƯỞNG ================");
        console.log("STT | Họ và Tên            | Ngày Sinh    | Chức Vụ         | Mức Lương");
        console.log("------------------------------------------------------------------");

        this.danhSach.forEach(cn => {
            console.log(cn.getDetail());
        });
    }
};
QuanLyCongNhan.hienThi();
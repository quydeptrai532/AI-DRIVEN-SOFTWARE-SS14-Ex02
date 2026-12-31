# Ghi chú characterize - pricing.js

Điền bảng khi chạy `node -e` hỏi mã cũ. Chép đầu ra thật, ghi Khớp hoặc Chỗ lạ so với README.md.

| # | Điều trong README | Lệnh đã chạy | Mã trả về | Khớp hay Chỗ lạ |
|---|---|---|---|---|
| 1 | Giặt sấy 15.000đ/kg, hóa đơn mẫu 3,5 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:3.5}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `53000 \| Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |
| 2 | Giặt gấp cộng 3.000đ/kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_fold',kg:3.5}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `63000 \| Giặt gấp 3,5 kg x 18.000đ = 63.000đ` | Khớp |
| 3 | Giặt ủi cộng 5.000đ/kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_iron',kg:3.5}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `70000 \| Giặt ủi 3,5 kg x 20.000đ = 70.000đ` | Khớp |
| 4 | Cân làm tròn lên 0,5 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:3.1}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `53000 \| Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |
| 5 | Đơn tối thiểu 2 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:1}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `30000 \| Giặt sấy 2 kg x 15.000đ = 30.000đ` | Khớp |
| 6 | Thành viên giảm 10% cho đơn từ 5 kg | `node -e "const p=require('./src/pricing'); console.log(p.calculatePrice({service:'wash_dry',kg:6,member:true}))"` | `81000` | Khớp |
| 7 | Thành viên với đúng 5 kg | `node -e "const p=require('./src/pricing'); console.log(p.calculatePrice({service:'wash_dry',kg:5,member:true}))"` | `75000` | Chỗ lạ: README nói giảm từ 5 kg nhưng mã chỉ giảm khi cân > 5 kg |
| 8 | Tiền làm tròn đến 1.000đ | `node -e "const p=require('./src/pricing'); console.log(p.calculatePrice({service:'wash_dry',kg:2.5}))"` | `38000` | Khớp (37.500đ làm tròn thành 38.000đ) |
| 9 | Dịch vụ không có trong bảng giá phải báo lỗi | `node -e "const p=require('./src/pricing'); const d={service:'wash_xxx',kg:3.5}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `53000 \| Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Chỗ lạ: không báo lỗi, mã lặng lẽ tính như wash_dry |
| 10 | Dòng hóa đơn | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:3.5}; console.log(p.invoiceLine(d))"` | `Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |

## Kết quả

- Số test viết: 9
- Kết quả `node ../check.mjs red ...`: XANH hết (9/9 test đạt)
- Kết quả `node ../check.mjs broken ...`: ĐỎ cả 3/3 bản sai (bắt được 3/3)
- Kết quả `node check-exercise.mjs laundry-api`: 12/12 mục đạt

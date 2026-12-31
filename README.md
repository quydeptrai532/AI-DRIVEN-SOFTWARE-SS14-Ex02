# laundry-api

API quản lý tiệm giặt ủi (bản cũ).

## Bảng giá

| Dịch vụ | Mã | Đơn giá |
|---|---|---|
| Giặt sấy | `wash_dry` | 15.000đ/kg |
| Giặt gấp | `wash_fold` | 15.000đ/kg + 3.000đ/kg gấp |
| Giặt ủi | `wash_iron` | 15.000đ/kg + 5.000đ/kg ủi |

## Quy tắc

- Cân được làm tròn lên nửa kg (0,5 kg).
- Đơn tối thiểu 2 kg.
- Thành viên được giảm 10% cho đơn từ 5 kg.
- Tiền làm tròn đến 1.000đ gần nhất.
- Hóa đơn in dạng: `Giặt sấy 3,5 kg x 15.000đ = 53.000đ`.
- Dịch vụ không có trong bảng giá phải báo lỗi.

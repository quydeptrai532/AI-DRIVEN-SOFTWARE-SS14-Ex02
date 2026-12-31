const { test } = require('node:test');
const assert = require('node:assert/strict');
const p = require('../src/pricing');

test('wash_dry 3,5 kg: giá 53.000đ', () => {
  const d = { service: 'wash_dry', kg: 3.5 };
  assert.equal(p.calculatePrice(d), 53000);
});

test('wash_fold 3,5 kg: cộng gấp 3.000đ/kg thành 63.000đ', () => {
  const d = { service: 'wash_fold', kg: 3.5 };
  assert.equal(p.calculatePrice(d), 63000);
});

test('wash_iron 3,5 kg: cộng ủi 5.000đ/kg thành 70.000đ', () => {
  const d = { service: 'wash_iron', kg: 3.5 };
  assert.equal(p.calculatePrice(d), 70000);
});

test('mức tối thiểu: 1 kg vẫn tính 2 kg = 30.000đ', () => {
  const d = { service: 'wash_dry', kg: 1 };
  assert.equal(p.calculatePrice(d), 30000);
});

test('làm tròn cân lên 0,5 kg: 3,1 kg thành 3,5 kg', () => {
  const d = { service: 'wash_dry', kg: 3.1 };
  assert.equal(p.invoiceLine(d), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('thành viên 6 kg được giảm 10% = 81.000đ', () => {
  const d = { service: 'wash_dry', kg: 6, member: true };
  assert.equal(p.calculatePrice(d), 81000);
});

test('chỗ lạ: thành viên đúng 5 kg không được giảm, vẫn 75.000đ', () => {
  const d = { service: 'wash_dry', kg: 5, member: true };
  assert.equal(p.calculatePrice(d), 75000);
});

test('chỗ lạ: dịch vụ lạ không báo lỗi mà tính như wash_dry', () => {
  const d = { service: 'wash_xxx', kg: 3.5 };
  assert.equal(p.calculatePrice(d), 53000);
  assert.equal(p.invoiceLine(d), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('dòng hóa đơn: đúng định dạng của mã cũ', () => {
  const d = { service: 'wash_dry', kg: 3.5 };
  assert.equal(p.invoiceLine(d), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

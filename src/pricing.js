const T = {
  wash_dry: { n: 'Giặt sấy', b: 15000, g: 0, i: 0 },
  wash_fold: { n: 'Giặt gấp', b: 15000, g: 3000, i: 0 },
  wash_iron: { n: 'Giặt ủi', b: 15000, g: 0, i: 5000 },
};
const D = 'wash_dry';
const M = 2;
const F = 3000;
const I = 5000;

function k(x) {
  let a = Number(x);
  if (!isFinite(a) || a < M) a = M;
  a = Math.ceil(a * 2) / 2;
  return a;
}

function u(s) {
  let t = T[s];
  if (!t) t = T[D];
  let p = t.b;
  if (s === 'wash_fold') p += F;
  if (s === 'wash_iron') p += I;
  return p;
}

function n(s) {
  let t = T[s];
  if (!t) t = T[D];
  return t.n;
}

function f(x) {
  return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function calculatePrice(d) {
  let s = d && d.service ? d.service : D;
  let a = k(d && d.kg);
  let p = u(s) * a;
  if (d && d.member && a > 5) p = p * 0.9;
  p = Math.round(p / 1000) * 1000;
  return p;
}

function invoiceLine(d) {
  let s = d && d.service ? d.service : D;
  let a = k(d && d.kg);
  let p = u(s);
  let tt = calculatePrice(d);
  let as = String(a).replace('.', ',');
  return n(s) + ' ' + as + ' kg x ' + f(p) + 'đ = ' + f(tt) + 'đ';
}

module.exports = { calculatePrice, invoiceLine };

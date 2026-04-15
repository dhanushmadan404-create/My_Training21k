class Calculation {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  add() {
    return this.a + this.b;
  }
  sub() {
    return this.a - this.b;
  }
  mul() {
    return this.a * this.b;
  }
  division() {
    return this.a / this.b;
  }
}
class Angle extends Calculation {
  triangle() {
    return Number((this.a * this.b) / 2);
  }
  rectangle() {
    return this.a * this.b;
  }
  square() {
    return (this.a * this.b) ** 2;
  }
  radius(num) {
    return (Math.PI * num) ** 2;
  }
}
function start() {
  h1 = new Calculation(21, 23);
  console.log(h1.add());
  console.log(h1.sub());
  console.log(h1.mul());
  console.log(h1.division());
  console.log("hello");
  h2 = new Angle(221, 423);
  console.log(h2.triangle());
  console.log(h2.rectangle());
  console.log(h2.square());
  console.log(h2.radius(32));
}

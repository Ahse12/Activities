let ball1;
let ball2;

function setup() {
  createCanvas(400, 400);

  // create 2 ball objects
  ball1 = new Ball(100, 100);
  ball2 = new Ball(300, 200);
}

function draw() {
  background(220);

  // display balls
  ball1.show();
  ball2.show();
}

// Ball class
class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 50;
  }

  show() {
    circle(this.x, this.y, this.size);
  }
}
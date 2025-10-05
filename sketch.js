function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(25, 25, 112);

  fill(173, 216, 230); 
  stroke(0, 191, 255); 
  strokeWeight(10);


  stroke(0);
  strokeWeight(1);

  fill(0, 105, 148);
  rect(0, 200, 600, 200);

  textSize(190);
  text("🪸", 10, 380); 

  textSize(75);
  text("🐠", mouseX, mouseY); 
  text("🐟", mouseY, mouseX); 
  text("🦑", mouseX, mouseX); 
  text("🪼", mouseY, mouseY); 
  textSize(130);
  text("🐬", 380, 240); 

  textSize(90);
  text("💧", 10, 50);
  text("💧", 150, 50);
  text("💧", 290, 50);
  text("💧", 430, 50);
}

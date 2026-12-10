let theMap;
let city;
let reef;
let thewild;
let sf = 1,
  tx = 0,
  ty = 0;
let index = 0;
let sas = null;
let img, RImg, CImg, WImg, CMimg, RMimg, currentImg;
let cImg, fImg, hImg, oImg, sImg, tImg;

async function setup() {
  createCanvas(900, 500);

  // Main images
  [img, RImg, CImg, WImg] = await Promise.all([
    loadImage("Screenshot 2026-11-19 at 3.43.48 PM.png"),
    loadImage("Reef.jpg"),
    loadImage("The city.jpg"),
    loadImage("TheWild.jpg"),
  ]);
  CMimg = await loadImage("Untitled_Artwork.gif");
  RMimg = await loadImage("School of fish.gif");

  // Images for The Wild

  currentImg = img;
  theMap = new Map(450, 250, 100, img);
  reef = new Reef(280, 210, RMimg);
  thewild = new theWild(cImg, 350, 150, 120, 120);
  city = new City(590, 410, CMimg);

  // Navigation buttons
  let cbutton = createButton("Explore the City");
  cbutton.mousePressed(() => (currentImg = CImg));

  let reefbutton = createButton("Explore the Reef");
  reefbutton.mousePressed(() => (currentImg = RImg));

  let wildbutton = createButton("Explore the Wild");
  wildbutton.mousePressed(() => (currentImg = WImg));

  let backbutton = createButton("Back");
  backbutton.mousePressed(() => (currentImg = img));
}

function draw() {
  background(220);
  if (currentImg) {
    imageMode(CENTER);
    image(currentImg, 450, 250, 900, 500);

    theMap.visible = currentImg === img;
    theMap.display();

    city.visible = currentImg === CImg;
    city.update();
    city.display();

    reef.visible = currentImg === RImg;
    reef.display();

    thewild.visible = currentImg === WImg;
    thewild.display();
  }
}



class Map {
  constructor(x, y, r, mapImg = img) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.img = mapImg;
    this.visible = true;
  }

  toggle() {
    this.visible = !this.visible;
  }
display(){
  if (this.visible) {
      if (!this.visible) return;
      imageMode(CENTER);
      image(this.img, 450, 250, 900, 500);
      fill(255);
      textAlign(CENTER, TOP);
      textSize(50);
      text("The Mangrove", width / 2, 80);
      textSize(30);
      text("The Wild", 450, 290);
      textSize(30);
      text("The City", 450, 250);
      textSize(30);
      text("The Reef", 450, 400);

      //reef
      let hoverReef = dist(mouseX, mouseY, 450, 450);
      if (hoverReef < 200) {
        fill(138, 147, 255, 100);
        console.log("hover");
      } else {
        fill(138, 147, 255, 50);
      }
      noStroke();
      ellipse(450, 450, 400, 250);
      //city
      let hoverCity = dist(mouseX, mouseY, 450, 240);
      noStroke();
      if (hoverCity < 125) {
        fill(161, 231, 255, 100);
      } else {
        fill(161, 231, 255, 50);
      }
      ellipse(450, 240, 250, 70);

      //wild
      let hoverWild = dist(mouseX, mouseY, 450, 250);
      if (hoverWild < 150) {
        fill(12, 179, 0, 100);
        console.log("hover");
      } else {
        fill(12, 179, 0, 50);
      }
      ellipse(450, 250, 300, 150);
    }
  }
}

class theWild {
  constructor(x,y) {
    this.x = x;
    this.y = y;
  }
  display() {
    if (!this.visible || !this.img) return;
    
  }
}

class Reef {
  constructor(x = 280, y = 210, reefImg = RMimg) {
    this.x = x;
    this.y = y;
    this.img = reefImg;
    this.visible = true;
  }

  toggle() {
    this.visible = !this.visible;
  }

  display() {
        if (this.visible) {
      if (!this.visible) return;
      image(this.img, mouseX + cos(frameCount * 0.05), 20, 100, 50);
      let hoverClam = dist(mouseX, mouseY, 450, 250);
      if (hoverClam < 200) {
        fill(52, 52, 250, 100);
        console.log("hover");
      } else {
        fill(52, 52, 250, 50);
      }
      ellipse(280, 210, 130, 50);
    }
  }
}


class City {
  constructor(x = 590, y = 410, cityImg = CMimg) {
    this.x = x;
    this.y = y;
    this.img = cityImg;
    this.visible = true;
  }

  toggle() {
    this.visible = !this.visible;
  }

  update() {}

  display() {
    if (!this.visible) return;
    imageMode(CENTER);
    if (this.img) {
      image(this.img, mouseX, mouseY, 300, 140);
    }

    fill(0);
    textAlign(LEFT, TOP);
    textSize(20);
    text("Colour in the Buildings!", 170, 24);

    if (!this.visible) return;
      image(this.img, mouseX, mouseY, 100, 60);
      let hoverShell = dist(mouseX, mouseY, 450, 250);
      if (hoverShell < 210) {
        fill(255, 118, 20, 100);
        console.log("hover");
      } else {
        fill(255, 118, 20, 10);
      }
      ellipse(590, 410, 100, 200);
    
    let hoverClaw = dist(mouseX, mouseY, 450, 250);
    if (hoverClaw < 200){
      fill(255, 118, 20,100);
      console.log("hover");
    } else{
    fill(255, 118, 20,10);
    ellipse(500, 450, 50, 100);
    }
    let hoverflower = dist(mouseX, mouseY, 450, 250);
    if (hoverflower < 300){
    fill(250, 175, 240, 100);
    }else{
    ellipse(710, 450, 200, 10);
  }
}
}

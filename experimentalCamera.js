let classifier;
let imageModelURL = 'https://teachablemachine.withgoogle.com/models/65gV9N2qy/';

let video;
let flippedVideo;
let label = "";
let labelText = "";
let personImage = null;
let currentLabel = ""; 

const personImages = {
  annieFarmer: 'epstein-victims-photos/annieFarmer/aF1.jpeg',
  tealaDavies: 'epstein-victims-photos/TealaDavies/tealaDavies.jpg',
  jenniferAraoz: 'epstein-victims-photos/jenniferAraoz/jA1.jpeg',
  sarahRansome: 'epstein-victims-photos/sarahRansome/sR1.jpg',
  virginiaGuiffre: 'epstein-victims-photos/virginiaGuiffre/vG1.jpg',
  tereasaHelm: 'epstein-victims-photos/tereasaHelm/tH1.jpeg',
  avaCordero: 'epstein-victims-photos/avaCordero/avaCordero1.jpg',
  mariaFarmer: 'epstein-victims-photos/mariaFarmer/mF1.jpeg'
};

const labelMap = {
  annieFarmer: "Annie Farmer",
  tealaDavies: "Teala Davies",
  jenniferAraoz: "Jennifer Araoz",
  sarahRansome: "Sarah Ransome",
  virginiaGuiffre: "Virginia Guiffre",
  tereasaHelm: "Tereasa Helm",
  mariaFarmer: "Maria Farmer",
  avaCordero: "Ava Cordero",
};

function preload() {
  classifier = ml5.imageClassifier(imageModelURL + 'model.json');
}

function setup() {
  // Use a fixed aspect ratio for now to ensure it fits the screen
  createCanvas(800, 400); 
  video = createCapture(VIDEO);
  video.size(400, 400);
  video.hide();
  classifyVideo();
}

function draw() {
  background(20); // Dark grey so you can see if the canvas is actually there

  // 1. Draw Camera Feed (Left side: 0 to 400)
  if (flippedVideo) {
    image(flippedVideo, 0, 0, 400, 400);
  }

  // 2. Draw Reference Image (Right side: 400 to 800)
  if (personImage) {
    image(personImage, 400, 0, 400, 400);
  } else if (labelText !== "") {
    // Debug: If we have a label but no image, show a placeholder
    fill(50);
    rect(400, 0, 400, 400);
    fill(255);
    textAlign(CENTER);
    text("Loading image...", 600, 200);
  }

  // 3. Draw Label Overlay
  fill(255, 255, 0); // Yellow for high visibility
  textSize(24);
  textAlign(LEFT);
  text(labelText, 20, 30);
}

function classifyVideo() {
  flippedVideo = ml5.flipImage(video);
  classifier.classify(flippedVideo, gotResult);
}

function gotResult(error, results) {
  if (error) {
    console.error(error);
    return;
  }

  let newLabel = results[0].label;

  if (newLabel !== currentLabel) {
    currentLabel = newLabel;
    
    if (labelMap[currentLabel]) {
      labelText = labelMap[currentLabel];
      
      // Load image and log to console if it fails
      loadImage(personImages[currentLabel], 
        (img) => {
          personImage = img;
          console.log("Successfully loaded: " + currentLabel);
        }, 
        (err) => {
          console.error("Could not find image at: " + personImages[currentLabel]);
          personImage = null;
        }
      );
    } else {
      labelText = "";
      personImage = null;
    }
  }
  classifyVideo();
}
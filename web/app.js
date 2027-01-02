let ppm = 820;   // fake reading for now

// find the parts of the page we need to change
const ppmText = document.getElementById("ppm");
const statusText = document.getElementById("status");
const messageText = document.getElementById("message");
const ring = document.getElementById("ring-fill");
const card = document.getElementById("current");
const graphLine = document.getElementById("graph-line");

// start with a full graph of fake readings
const readings = [];
for (let i = 0; i < 31; i++) {
  readings.push(600 + i * 7);
}

function drawGraph() {
  let points = "";

  for (let i = 0; i < readings.length; i++) {
    const x = (i - 1) * 22;
    const y = 200 - (readings[i] - 400) / 1400 * 200;
    points = points + x + "," + y + " ";
  }

  graphLine.setAttribute("points", points);

  // slide the line left by one reading
  graphLine.animate(
    [
      { transform: "translateX(22px)" },
      { transform: "translateX(0px)" }
    ],
    { duration: 1000 }
  );
}

function update() {
  // make a new fake reading
  ppm = ppm + Math.round(Math.random() * 60 - 20);

  // pretend someone opened a window
  if (ppm > 1700) {
    ppm = 600;
  }

  ppmText.textContent = ppm;

  // save the reading and draw the graph
  readings.push(ppm);
  if (readings.length > 31) {
    readings.shift();
  }
  drawGraph();

  // fill the ring: 400 is empty, 1800 is full
  const percent = (ppm - 400) / 1400 * 100;
  ring.style.strokeDasharray = percent + " 100";

  // choose the level
  if (ppm < 1000) {
    statusText.textContent = "Air is good";
    messageText.textContent = "Nothing to do.";
    ring.style.stroke = "#2e9e6b";
    graphLine.style.stroke = "#2e9e6b";
    card.style.background = "#e3f3ea";
  } else if (ppm < 1400) {
    statusText.textContent = "Getting stuffy";
    messageText.textContent = "Think about some fresh air soon.";
    ring.style.stroke = "#d9952b";
    graphLine.style.stroke = "#d9952b";
    card.style.background = "#fbf0da";
  } else {
    statusText.textContent = "Open a window";
    messageText.textContent = "CO2 is high in here.";
    ring.style.stroke = "#cf4a3c";
    graphLine.style.stroke = "#cf4a3c";
    card.style.background = "#fbe4e1";
  }
}

setInterval(update, 1000);
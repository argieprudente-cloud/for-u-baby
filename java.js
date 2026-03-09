/* more small grass */
for (let i = 0; i < 100; i++) {  // more blades
  const grass = document.createElement("div");
  grass.className = "grass-small";
  grass.style.left = Math.random() * window.innerWidth + "px";
  grass.style.height = 40 + Math.random() * 60 + "px";  // shorter grass
  document.body.appendChild(grass);
} 
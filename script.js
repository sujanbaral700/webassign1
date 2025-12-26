const container = document.getElementById("container");
const sections = document.querySelectorAll("#container div");

container.style.display = "grid";
container.style.gridTemplateColumns = "1fr 1fr";
container.style.gridTemplateRows = "1fr 1fr";
container.style.height = "100vh";

sections.forEach((sec, index) => {
    sec.style.border = "2px solid black";
    sec.style.backgroundColor = "white";
    sec.style.display = "flex";
    sec.style.alignItems = "center";
    sec.style.justifyContent = "center";
    sec.style.fontSize = "20px";
    sec.style.fontWeight = "bold";
    sec.style.transition = "background-color 0.4s ease, box-shadow 0.3s ease";
    sec.style.userSelect = "none";

    const cursors = ["crosshair", "pointer", "grab", "resize"];
    sec.style.cursor = cursors[index];

    sec.innerHTML = "";
});

const colors = {
    s1: "red",
    s2: "blue",
    s3: "green",
    s4: "orange"
};

const textContent = {
    s1: "My life<br>My rules",
    s2: "Creative Thinking",
    s3: "Innovation",
    s4: "JavaScript is Fun"
};

sections.forEach(sec => {
    sec.addEventListener("mouseenter", () => {
        sections.forEach(s => {
            s.style.backgroundColor = "white";
            s.style.boxShadow = "none";
            s.innerHTML = "";
        });

        sec.style.backgroundColor = colors[sec.id];
        sec.style.boxShadow = "0 0 15px grey";
        sec.innerHTML = textContent[sec.id];
    });
});

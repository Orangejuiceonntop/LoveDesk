//grab the glass from the page

const magnifyingGlass = document.querySelector(".magnifying-glass")
const website = document.querySelector("#website")
const objects = document.querySelectorAll(".object")
const stage = document.querySelector(".stage");

//remember where glass is
let x = 0
let y = 0

//when a key is pressed
document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;

    //ignore non-arrow keys
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    //dont let them leave desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    //put the glass at new position
    magnifyingGlass.style.left = x - 10 + "px";
    magnifyingGlass.style.top = y - 10 + "px";

    stage.className = "stage";

    for (const object of objects) {
        if (x === object.offsetLeft && y === object.offsetTop) {
            object.classList.add("big");
            stage.classList.add("open-" + object.id)
        } else {
            object.classList.remove("big");
        }
    }

};



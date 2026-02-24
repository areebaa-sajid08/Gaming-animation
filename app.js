var fighter = document.getElementById("fighter");

var left = 50;
var bottom = 20;
var jumping = false;   // jump control

document.onkeydown = function (event) {
    var key = event.keyCode;

    // Right Arrow
    if (key == 39) {
        left += 20;
        fighter.style.left = left + "px";
    }

    // Left Arrow
    else if (key == 37) {
        left -= 20;
        fighter.style.left = left + "px";
    }

    // Up Arrow (Smooth Jump)
    else if (key == 38 && jumping == false) {
        jumping = true;

        bottom += 120; // jump height
        fighter.style.bottom = bottom + "px";

        // come back down after jump
        setTimeout(function () {
            bottom -= 120;
            fighter.style.bottom = bottom + "px";
            jumping = false;
        }, 400);
    }

    // Down Arrow
    else if (key == 40) {
        bottom -= 20;
        fighter.style.bottom = bottom + "px";
    }
}
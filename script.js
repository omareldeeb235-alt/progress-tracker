let button = document .getElementById("Addwork");
let minutesbox = document .getElementById("Min");
let workoutbox = document .getElementById("Workout");
let otherbox = document .getElementById("Otherworkout");
let databox = document .getElementById("Date");
let today = new Date() .toISOString() .split("T")[0];
databox .max =today;
let list = document .getElementById("list");
let clearbutton = document .getElementById("clear all");
let GG = JSON.parse(localStorage.getItem("workouts")) || [];
GG.forEach(function(text) {
    let item = document.createElement("li");
    item .textContent = text;
    list .appendChild(item);
});
button .addEventListener("click", function(){
    if (databox.value === "" || minutesbox.value === "") {
        alert("Bro you forget to fillout date and time fill them to track your progress perfectly");
        return;
    }

      let workoutname = workoutbox.value;
        if (workoutname === "Other") {
            workoutname = otherbox.value;
        }

    let item = document .createElement("li");
    item.textContent = databox.value + " - " + workoutname + " - " + minutesbox.value + " minutes";
    list .appendChild(item);
    GG .push (item.textContent);
    localStorage.setItem("workouts", JSON.stringify(GG));
});
clearbutton .addEventListener("click", function(){
    GG = [];
    list.innerHTML = "";
    localStorage .removeItem("workouts");
})


// Default time format
let is24Hour = false;

// Update clock
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // AM / PM
    const ampm = hours >= 12 ? "PM" : "AM";

    // Convert to 12-hour format
    if (!is24Hour) {
        hours = hours % 12 || 12;
    }

    // Add zero before single digits
    const formattedHours = String(hours).padStart(2, "0");
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    // Display time
    document.getElementById("hours").textContent = formattedHours;
    document.getElementById("minutes").textContent = formattedMinutes;
    document.getElementById("seconds").textContent = formattedSeconds;

    // Show AM/PM only in 12-hour format
    document.getElementById("ampm").textContent =
        is24Hour ? "24-HOUR FORMAT" : ampm;

    // Display date and day
    const days = [
        "Sunday", "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday"
    ];

    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    document.getElementById("day").textContent =
        days[now.getDay()];

    document.getElementById("date").textContent =
        `${String(now.getDate()).padStart(2, "0")} ${months[now.getMonth()]} ${now.getFullYear()}`;
}

// 12-hour format button
document.getElementById("format12").addEventListener("click", function () {

    is24Hour = false;

    this.classList.add("active");
    document.getElementById("format24").classList.remove("active");

    updateClock();
});

// 24-hour format button
document.getElementById("format24").addEventListener("click", function () {

    is24Hour = true;

    this.classList.add("active");
    document.getElementById("format12").classList.remove("active");

    updateClock();
});

// Dark / Light mode
document.getElementById("themeToggle").addEventListener("click", function () {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        this.textContent = "☾ Dark Mode";
    } else {
        this.textContent = "☀ Light Mode";
    }
});

// Run immediately and update every second
updateClock();

setInterval(updateClock, 1000);

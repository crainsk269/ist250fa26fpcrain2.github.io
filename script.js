/* Display Current Date and Time JS*/

function updateDateTime() {
const now = new Date();
document.getElementById("date-time").textContent = now.toLocaleString();
}

updateDateTime();

setInterval(updateDateTime, 1000);

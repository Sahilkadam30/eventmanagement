const eventName = localStorage.getItem("selectedEvent");
document.getElementById("eventName").value = eventName;

let bookedSeats =
    JSON.parse(localStorage.getItem(eventName + "_seats")) || [];

let selectedSeats = [];
const seatContainer = document.getElementById("seats");

for (let i = 1; i <= 30; i++) {
    const seat = document.createElement("div");
    seat.innerText = i;
    seat.className = "seat";

    if (bookedSeats.includes(i)) {
        seat.classList.add("booked");
    }

    seat.onclick = () => {
        if (seat.classList.contains("booked")) return;

        seat.classList.toggle("selected");
        if (selectedSeats.includes(i)) {
            selectedSeats = selectedSeats.filter(s => s !== i);
        } else {
            selectedSeats.push(i);
        }
    };

    seatContainer.appendChild(seat);
}

function confirmBooking(e) {
    e.preventDefault();

    localStorage.setItem(
        "selectedSeats",
        JSON.stringify(selectedSeats)
    );

    window.location.href = "payment.html";
}

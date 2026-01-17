const eventName = localStorage.getItem("selectedEvent");
const seats = JSON.parse(localStorage.getItem("selectedSeats"));

document.getElementById("summary").innerText =
    `Event: ${eventName}\nSeats: ${seats.join(", ")}`;

function pay() {
    let booked =
        JSON.parse(localStorage.getItem(eventName + "_seats")) || [];

    booked = [...booked, ...seats];

    localStorage.setItem(
        eventName + "_seats",
        JSON.stringify(booked)
    );

    alert("🎉 Payment Successful & Booking Confirmed!");
    window.location.href = "dashboard.html";
}

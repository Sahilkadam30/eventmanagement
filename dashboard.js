const role = localStorage.getItem("role") || "user";
document.getElementById("role").innerText = role.toUpperCase();

// default events
const defaultEvents = {
    comedy: [
        { title: "Stand-up Night", price: "₹499", img: "images/comedy.jpg" }
    ],
    concert: [
        { title: "Rock Concert", price: "₹1499", img: "images/concert.jpg" }
    ]
};

// admin events
const adminEvents = JSON.parse(localStorage.getItem("events")) || [];

function loadEvents(type) {
    const container = document.getElementById("eventCards");
    container.innerHTML = "";

    let combined = [...(defaultEvents[type] || [])];

    adminEvents
        .filter(e => e.category === type)
        .forEach(e => combined.push(e));

    combined.forEach(event => {
        container.innerHTML += `
            <div class="card">
                <img src="${event.img}">
                <div class="card-body">
                    <h3>${event.title}</h3>
                    <p>${event.price}</p>
                    ${
                        role === "admin"
                        ? `<button onclick="window.location.href='admin.html'">Manage</button>`
                        : `<button onclick="bookEvent('${event.title}')">Book Now</button>`
                    }
                </div>
            </div>
        `;
    });
}

function bookEvent(name) {
    localStorage.setItem("selectedEvent", name);
    window.location.href = "booking.html";
}

function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

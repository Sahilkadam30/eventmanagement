let events = JSON.parse(localStorage.getItem("adminEvents")) || [];

const list = document.getElementById("eventList");

function render() {
    list.innerHTML = "";
    events.forEach((e, i) => {
        list.innerHTML += `
            <li>
                ${e.title} (${e.category})
                <span>
                    <button onclick="deleteEvent(${i})">❌</button>
                </span>
            </li>
        `;
    });
}

function addEvent(e) {let events = JSON.parse(localStorage.getItem("events")) || [];

const list = document.getElementById("eventList");

function render() {
    list.innerHTML = "";
    events.forEach((e, i) => {
        list.innerHTML += `
            <li>
                ${e.title} (${e.category}) - ${e.price}
                <button onclick="deleteEvent(${i})">❌</button>
            </li>
        `;
    });
}

function addEvent(e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value;

    events.push({
        title,
        category,
        price,
        img: "images/default.jpg"
    });

    localStorage.setItem("events", JSON.stringify(events));
    render();
    e.target.reset();
}

function deleteEvent(index) {
    events.splice(index, 1);
    localStorage.setItem("events", JSON.stringify(events));
    render();
}

render();

    e.preventDefault();

    const title = document.getElementById("title").value;
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value;

    events.push({ title, category, price });
    localStorage.setItem("adminEvents", JSON.stringify(events));
    render();
    e.target.reset();
}

function deleteEvent(index) {
    events.splice(index, 1);
    localStorage.setItem("adminEvents", JSON.stringify(events));
    render();
}

render();

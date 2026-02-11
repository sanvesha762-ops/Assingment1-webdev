const eventForm = document.getElementById("eventForm");
const eventTitle = document.getElementById("eventTitle");
const eventDate = document.getElementById("eventDate");
const eventCategory = document.getElementById("eventCategory");
const eventDescription = document.getElementById("eventDescription");

const clearAllBtn = document.getElementById("clearAllBtn");
const addSampleBtn = document.getElementById("addSampleBtn");
const eventContainer = document.getElementById("eventContainer");


let sampleEvent =
    [
        {
            title: "Dance WORKSHOP",
            date: "14-02-2026",
            category: "workshop",
            description: "Dance your heart out. Do not forget your passion in race of life"
        },
        {
            title: "Tech Event",
            date: "15-02-2026",
            category: "conference",
            description: "Join us for an exciting conference on web development trends and best practices. Learn from industry experts, network with fellow developers, and discover the latest tools and technologies shaping the future of web development. Don't miss this opportunity to enhance your skills and stay ahead in the ever-evolving world of web development!"
        }
    ]

function createEventCard(eventData){
    const card = document.createElement("div");
    card.innerHTML=`
    <button class=delete-btn>X</button>
    <h3>${eventData.title}</h3>
    <div>${eventData.date}</div>
    <span>${eventData.category}</span>
    <p>${eventData.description}</p>
    `
    return card;

}

function addEvent(eventData){
  const emptyState=document.querySelector(".empty-state");
  if(emptyState) emptyState.remove();

  eventContainer.appendChild(createEventCard(eventData));

}

eventForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const eventData = {
        title: eventTitle.value,
        date: eventDate.value,
        category: eventCategory.value,
        description: eventDescription.value
    }

    addEvent(eventData);
    eventForm.reset();

})
eventForm.addEventListener("submit", e => {
    e.preventDefault();});

clearAllBtn.onclick = () => {
    eventContainer.innerHTML = "";
    eventContainer.innerHTML = `<div class="empty-state">No events added yet. Please add an event.</div>`;
};

addSampleBtn.onclick = () => {
    sampleEvent.forEach(eventData => addEvent(eventData));
};

eventContainer.addEventListener("click", e => {
    if(e.target.classList.contains("delete-btn")){
        e.target.parentElement.remove();
    }
});
const cardsContainer = document.getElementById("cards-container");

const eventCards = [
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
  {
    image: "./assets/images/png/card-image.png",
    title: "Lorem ipsum dolor sit de",
    date: "10/02/2022",
    location: "Mumbai",
    people: "1,080",
  },
];

cardsContainer.innerHTML = eventCards
  .map(function (card) {
    return `
      <div class="card">
        <div class="image-content">
          <img src="${card.image}" alt="card-image">
        </div>
        <h1 class="heading1">${card.title}</h1>
        <div class="info1">
          <img src="./assets/images/svg/calender2.svg" alt="calender">
          <h2>${card.date}</h2>
        </div>
        <div class="info2">
          <img src="./assets/images/svg/location-icon.svg" alt="location">
          <h2>${card.location}</h2>
        </div>
        <div class="info3">
          <img src="./assets/images/svg/people-group.svg" alt="group">
          <h2>${card.people}</h2>
        </div>
        <button title="button" class="check-btn">Go Check</button>
      </div>
    `;
  })
  .join("");

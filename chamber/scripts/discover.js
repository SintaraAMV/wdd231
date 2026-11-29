import { places } from '../data/places.mjs';

const cardsContainer = document.querySelector('#cards');
const visitMessage = document.querySelector('#visit-message');

function displayCards() {
  places.forEach(place => {
    const card = document.createElement('article');
    card.classList.add('card');
    card.innerHTML = `
      <h2>${place.name}</h2>
      <figure>
        <img src="${place.image}" alt="${place.name}" width="300" height="200" loading="lazy">
      </figure>
      <address>${place.address}</address>
      <p>${place.description}</p>
      <button>Learn More</button>
    `;
    cardsContainer.appendChild(card);
  });
}

function showVisitMessage() {
  const now = Date.now();
  const lastVisit = localStorage.getItem('lastVisit');
  
  if (!lastVisit) {
    visitMessage.textContent = 'Welcome! Let us know if you have any questions.';
  } else {
    const days = Math.floor((now - lastVisit) / (1000 * 60 * 60 * 24));
    if (days < 1) {
      visitMessage.textContent = 'Back so soon! Awesome!';
    } else if (days === 1) {
      visitMessage.textContent = 'You last visited 1 day ago.';
    } else {
      visitMessage.textContent = `You last visited ${days} days ago.`;
    }
  }
  
  localStorage.setItem('lastVisit', now);
}

document.querySelector('#menu-button').addEventListener('click', () => {
  document.querySelector('#main-nav').classList.toggle('show');
});

displayCards();
showVisitMessage();

const menuButton = document.querySelector('#menu-button');
const nav = document.querySelector('#main-nav');

if (menuButton) {
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
}


const visitCountEl = document.querySelector('#visit-count');
if (visitCountEl) {
  let visits = Number(localStorage.getItem('visitCount')) || 0;
  visits++;
  localStorage.setItem('visitCount', visits);
  visitCountEl.textContent = `You have visited this page ${visits} time${visits === 1 ? '' : 's'}.`;
}


async function loadResources() {
  const grid = document.querySelector('#resource-grid');
  if (!grid) return;

  try {
    const response = await fetch('data/resources.json');
    if (!response.ok) throw new Error('Network response was not ok');
    const resources = await response.json();

    
    const learningResources = resources.filter(item => item.category === 'Learning');

    resources.forEach(resource => {
      const card = document.createElement('article');
      card.classList.add('resource-card');
      card.innerHTML = `
        <h3>${resource.name}</h3>
        <p><strong>Category:</strong> ${resource.category}</p>
        <p>${resource.description}</p>
        <button class="learn-more" data-name="${resource.name}" data-desc="${resource.description}" data-cat="${resource.category}" data-url="${resource.url}">Learn More</button>
      `;
      grid.appendChild(card);
    });

    // Modal functionality
    const modal = document.querySelector('#resource-modal');
    const closeBtn = document.querySelector('#close-modal');
    if (modal && closeBtn) {
      grid.addEventListener('click', (e) => {
        if (e.target.classList.contains('learn-more')) {
          document.querySelector('#modal-title').textContent = e.target.dataset.name;
          document.querySelector('#modal-description').textContent = e.target.dataset.desc;
          document.querySelector('#modal-category').textContent = `Category: ${e.target.dataset.cat}`;
          const link = document.querySelector('#modal-url');
          link.href = e.target.dataset.url;
          modal.showModal();
        }
      });
      closeBtn.addEventListener('click', () => modal.close());
    }
  } catch (error) {
    console.error('Error loading resources:', error);
    grid.innerHTML = '<p>Unable to load resources at this time.</p>';
  }
}

// Thank you page - display URL search params
const detailsEl = document.querySelector('#submission-details');
if (detailsEl) {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name') || 'Not provided';
  const category = params.get('category') || 'Not provided';
  const url = params.get('url') || 'Not provided';
  const description = params.get('description') || 'Not provided';

  detailsEl.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Category:</strong> ${category}</p>
    <p><strong>URL:</strong> ${url}</p>
    <p><strong>Description:</strong> ${description}</p>
  `;
}

loadResources();

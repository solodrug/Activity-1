// Creates a styled profile card element with remove functionality
export function createProfileCard(name, role) {
  const card = document.createElement('div');
  card.className = 'profile-card';

  card.innerHTML = `
    <h3>${name}</h3>
    <p>${role}</p>
    <button class="removeBtn">Remove</button>
  `;

  card.querySelector('.removeBtn').addEventListener('click', () => {
    // Animate before removal
    card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => card.remove(), 300);
  });

  return card;
}

import { createProfileCard } from './profileCard.js';

const openModalBtn = document.getElementById('openModalBtn');
const modal = document.getElementById('profileModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const profileForm = document.getElementById('profileForm');
const profileContainer = document.getElementById('profileContainer');

// Open modal when clicking Add Profile
openModalBtn.addEventListener('click', () => {
  modal.style.display = 'block';
  profileForm.name.focus();
});

// Close modal function
function closeModal() {
  modal.style.display = 'none';
  profileForm.reset();
}

// Close modal on clicking close button
closeModalBtn.addEventListener('click', closeModal);

// Close modal if user clicks outside modal content
window.addEventListener('click', e => {
  if (e.target === modal) {
    closeModal();
  }
});

// Handle form submit to create profile card
profileForm.addEventListener('submit', e => {
  e.preventDefault();

  const name = profileForm.name.value.trim();
  const role = profileForm.role.value.trim();

  if (!name || !role) {
    alert('Please fill in both Name and Role!');
    return;
  }

  const newCard = createProfileCard(name, role);
  profileContainer.appendChild(newCard);

  closeModal();
});

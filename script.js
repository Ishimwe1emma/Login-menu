// Get dropdown button and menu
const dropBtn = document.getElementById('dropBtn');
const dropMenu = document.getElementById('dropMenu');

// Toggle dropdown on button click
dropBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent click from bubbling to window
    dropMenu.classList.toggle('show');
});

// Close dropdown if clicking outside
window.addEventListener('click', (e) => {
    if (!dropBtn.contains(e.target) && !dropMenu.contains(e.target)) {
        dropMenu.classList.remove('show');
    }
});


const container = document.getElementById('user-container');
const errorMessage = document.getElementById('error-message');
const reloadBtn = document.getElementById('reload-btn');

// Function to fetch and display users
function fetchUsers() {
  container.innerHTML = ""; 
  errorMessage.textContent = "";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(users => {
      users.forEach(user => {
        const card = document.createElement('div');
        card.classList.add('user-card');
        card.innerHTML = `
          <h2>${user.name}</h2>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
        `;
        container.appendChild(card);
      });
    })
    .catch(error => {
      errorMessage.textContent = "Error fetching data: " + error.message;
    });
}

// Load users on page load
fetchUsers();

// Reload button handler
reloadBtn.addEventListener("click", fetchUsers);

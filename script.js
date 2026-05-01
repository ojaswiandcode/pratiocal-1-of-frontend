async function fetchUsers() {
  const container = document.getElementById("user-container");
  const loader = document.getElementById("loader");

  container.innerHTML = "";
  loader.classList.remove("hidden");

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const users = await response.json();

    loader.classList.add("hidden");

    users.forEach(user => {
      const div = document.createElement("div");
      div.classList.add("card");

      div.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
      `;

      container.appendChild(div);
    });

  } catch (error) {
    loader.classList.add("hidden");
    container.innerHTML = "<p style='color:red;'>Error loading data</p>";
    console.error(error);
  }
}
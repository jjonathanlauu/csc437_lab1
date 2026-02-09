function createHeader() {
  const header = document.createElement("header");
  header.className = "site-header";

  header.innerHTML = `
    <nav class="navbar">
      <span class="site-name">Jonathan Lau</span>

      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="projects.html">Projects</a></li>
        <li><a href="hobbies.html">Hobbies</a></li>
      </ul>

      <div class="header-controls">
        <label>
          <input type="checkbox" id="dark-mode-toggle" autocomplete="off" />
          Dark mode
        </label>

        <button class="menu-button">Menu</button>
      </div>
    </nav>
  `;

  const menuButton = header.querySelector(".menu-button");
  const navLinks = header.querySelector(".nav-links");

  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.body.addEventListener("click", (event) => {
    if (!header.contains(event.target)) {
      navLinks.classList.remove("open");
    }
  });

  return header;
}

const header = createHeader();
document.body.prepend(header);
const darkToggle = header.querySelector("#dark-mode-toggle");

darkToggle.addEventListener("change", () => {
  if (darkToggle.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("darkMode", "on");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("darkMode", "off");
  }
});
const savedMode = localStorage.getItem("darkMode");

if (savedMode === "on") {
  document.body.classList.add("dark-mode");
  darkToggle.checked = true;
}

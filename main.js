// Get elements from the DOM
const header = document.getElementById("header");
const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");
const navbarLinks = document.querySelectorAll("#navbar a");

// Function to handle the navbar toggle for mobile
menuIcon.onclick = () => {
  navbar.classList.toggle("md:top-[100%]");
  navbar.classList.toggle("md:top-[-100%]");
};

// Function to handle the shadow effect on the header when scrolling
window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("shadow", "bg-white", "text-black");
    menuIcon.classList.add("text-black"); // Ensure menu icon also changes color
    // Change nav links to black
    navbarLinks.forEach(link => link.classList.add("text-black"));
  } else {
    header.classList.remove("shadow", "bg-white", "text-black");
    menuIcon.classList.remove("text-black"); // Revert menu icon color
    // Change nav links back to white
    navbarLinks.forEach(link => link.classList.remove("text-black"));
  }
});

// Close the navbar when a link is clicked (for mobile)
navbarLinks.forEach(link => {
  link.onclick = () => {
    navbar.classList.remove("md:top-[100%]");
    navbar.classList.add("md:top-[-100%]");
  };
});

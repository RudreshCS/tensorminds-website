
// Load the header from header.html
fetch("header.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("header").innerHTML = data;

    // After header is loaded, highlight the current page
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("#mainNav .nav-link").forEach(link => {
      if (link.getAttribute("data-page") === currentPage) {
        link.classList.add("active");
      }
    });
  });

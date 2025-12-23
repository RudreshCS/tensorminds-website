// post.js

const blogPosts = {
  1: {
    title: "Featured post",
    date: "Nov 13",
    content: "This is the full content of the featured blog post. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.",
    image: "/Assets/iot.jpg"
  },
  2: {
    title: "Third post",
    date: "Nov 14",
    content: "This is the full content of the third blog post. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.",
    image: "/Assets/icon.jpg"
  }
};

// Get blog post ID from URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const post = blogPosts[id];

if (post) {
  document.getElementById("post-title").textContent = post.title;
  document.getElementById("post-date").textContent = post.date;
  document.getElementById("post-content").textContent = post.content;
  const postImage = document.getElementById("post-image");
  postImage.src = post.image;
  postImage.alt = post.title;
} else {
  document.querySelector(".container").innerHTML = "<h2>Post not found.</h2>";
}

const API = "http://localhost:5000/api";
const id = new URLSearchParams(window.location.search).get("id");

fetch(`${API}/blogs/${id}`)
  .then(res => res.json())
  .then(b => {
    title.innerText = b.title;
    content.innerText = b.content;
  });

const API = "http://localhost:5000/api";
const token = localStorage.getItem("token");
let editId = null;

function saveBlog() {
  const url = editId ? `${API}/blogs/${editId}` : `${API}/blogs`;
  const method = editId ? "PUT" : "POST";

  fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify({
      title: title.value,
      content: content.value
    })
  })
  .then(() => {
    editId = null;
    title.value = "";
    content.value = "";
    loadBlogs();
  });
}

function loadBlogs() {
  fetch(`${API}/blogs`)
    .then(res => res.json())
    .then(data => {
      blogs.innerHTML = data.map(b => `
        <div class="blog">
          <h3>${b.title}</h3>
          <p>${b.content}</p>
          <button onclick="editBlog('${b._id}', '${b.title}', '${b.content}')">Edit</button>
          <button onclick="deleteBlog('${b._id}')">Delete</button>
          <a href="blog.html?id=${b._id}">View</a>
        </div>
      `).join("");
    });
}

function editBlog(id, t, c) {
  editId = id;
  title.value = t;
  content.value = c;
}

function deleteBlog(id) {
  if (!token) {
    alert("You must be logged in to delete a blog");
    return;
  }

  fetch(`${API}/blogs/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": token
    }
  })
    .then(res => {
      if (!res.ok) {
        return res.json().then(err => {
          throw new Error(err.message || "Delete failed");
        });
      }
      return res.json();
    })
    .then(data => {
      alert(data.message || "Blog deleted successfully");
      loadBlogs();
    })
    .catch(err => {
      alert(err.message);
      console.error("Delete error:", err);
    });
}


loadBlogs();

const API = "http://localhost:5000/api";

function register() {
  const nameValue = document.getElementById("name").value;
  const emailValue = document.getElementById("regEmail").value;
  const passwordValue = document.getElementById("regPassword").value;

  if (!nameValue || !emailValue || !passwordValue) {
    alert("All fields are required");
    return;
  }

  fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: nameValue,
      email: emailValue,
      password: passwordValue
    })
  })
  .then(res => res.json())
  .then(data => alert(data.message));
}


function login() {
  const emailValue = document.getElementById("email").value;
  const passwordValue = document.getElementById("password").value;

  if (!emailValue || !passwordValue) {
    alert("Email and password are required");
    return;
  }

  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: emailValue,
      password: passwordValue
    })
  })
    .then(res => {
      if (!res.ok) {
        return res.json().then(err => {
          throw new Error(err.message || "Login failed");
        });
      }
      return res.json();
    })
    .then(data => {
      if (!data.token) {
        alert("Login failed: Token not received");
        return;
      }

      localStorage.setItem("token", data.token);
      alert("Login successful");
      window.location.href = "dashboard.html";
    })
    .catch(err => {
      alert(err.message);
      console.error("Login error:", err);
    });
}

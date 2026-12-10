function register(event) {
  event.preventDefault();
  
  let firstname = document.getElementById("firstname").value;
  let lastname = document.getElementById("lastname").value;
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  
  if (firstname == "" || lastname == "" || username == "" || password == "") {
    console.log("Please fill out all fields.");
    return;
  }
  
  let newUser = {
    firstname: firstname,
    lastname: lastname,
    username: username,
    password: password
  };
  
  fetch('/users/register', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(newUser)
  })
 .then(response => response.json().then(data => ({ ok: response.ok, data })))
  .then(({ ok, data }) => {
    if (ok) {
      localStorage.setItem('user', JSON.stringify(data));
      window.location.href = 'task.html';
    } else {
      console.log('Registration failed: ' + data.message);
    }
  })
  .catch(error => console.log('Error:', error));
}

function login(event) {
  event.preventDefault();
  
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  
  if (username == "" || password == "") {
    console.log("Please fill out all fields.");
    return;
  }
  
  let loginUser = {
    username: username,
    password: password
  };
  
  fetch('/users/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(loginUser)
  })
   .then(response => response.json().then(data => ({ ok: response.ok, data })))
  .then(({ ok, data }) => {
    if (ok) {
      localStorage.setItem('user', JSON.stringify(data));
      window.location.href = 'task.html';
    } else {
      console.log('Login failed: ' + data.message);
    }
  })
  .catch(error => console.log('Error:', error));
}

function checkAuth() {
  let user = localStorage.getItem('user');
  return user ? true : false;
}

function logout() {
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", register);
}

if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", login);
}
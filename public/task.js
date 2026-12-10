let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

function addTask(event) {
    event.preventDefault();

    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;
    let location = document.getElementById("location").value;
    let payrate = document.getElementById("payrate").value;
    let expiry = document.getElementById("expiry").value;
    let categoryID = document.getElementById("category").value;

    if (title == "" || description == "" || location == "" || payrate == "") {
        document.getElementById("message").innerText = "Please fill out all fields.";
        return;
    }

    let newTask = {
        title: title,
        description: description,
        location: location,
        payrate: payrate,
        expiry: expiry,
        categoryID: categoryID,
        userID: user.UserID
    };

    fetch('/jobs/create', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(newTask)
    })
    .then(response => response.json().then(data => ({ ok: response.ok, data })))
    .then(({ ok, data }) => {
        if (ok) {
            document.getElementById("message").innerText = 'Task "' + data.Title + '" was added!';
            document.getElementById("taskForm").reset();
        } else {
            document.getElementById("message").innerText = "Error: " + data.message;
        }
    })
    .catch(error => console.log('Error:', error));
}

document.getElementById("taskForm").addEventListener("submit", addTask);
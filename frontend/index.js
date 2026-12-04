var users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        name: "Jane Smith",
        gender: "Female",
        image: "jane.png"
    }
];

var curId = 0;

// 1. Toggle between predefined users
function toggleUser() {
    curId = (curId + 1) % users.length;

    var userImage = document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src = users[curId].image;
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;
}

// 2. Fetch a random user using Random User API
function randomUser() {
    fetch('https://randomuser.me/api/')
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var user = data.results[0];

            document.getElementById("user-image").src =
                user.picture.large;

            document.getElementById("user-name").innerHTML =
                user.name.first + " " + user.name.last;

            document.getElementById("user-gender").innerHTML =
                user.gender;
        })
        .catch(function(error) {
            console.log("Error:", error);
        });
}

// 3. Fetch a random user with additional details
function MyrandomUser() {

    // Generate a random index (0 or 1)
    var randomId = Math.floor(Math.random() * users.length);

    var user = users[randomId];

    var userImage = document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src = user.image;
    userName.innerHTML = user.name;
    userGender.innerHTML = user.gender;
}
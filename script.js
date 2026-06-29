// Modal

function openModal() {
    document.getElementById("offerModal").style.display = "block";
}

function closeModal() {
    document.getElementById("offerModal").style.display = "none";
}

// Geolocation

function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(function(position) {

            document.getElementById("demo").innerHTML =
                "Latitude: " + position.coords.latitude +
                "<br>Longitude: " + position.coords.longitude;

        });

    } else {

        document.getElementById("demo").innerHTML =
            "Geolocation is not supported.";

    }

}

// Local Storage

localStorage.setItem(
    "user",
    "SportsWear Customer"
);

console.log(localStorage.getItem("user"));


// Registration

const registerBtn = document.getElementById("registerBtn");

registerBtn.addEventListener("click", () => {

    const name = document.getElementById("name").value;

    const password = document.getElementById("password").value;

    const email = document.getElementById("email").value;

    const dob = document.getElementById("dob").value;

    const category = document.getElementById("category").value;

    const photo = document.getElementById("photo").files[0];

    // Validation

    if (
        name === "" ||
        password === "" ||
        email === "" ||
        dob === "" ||
        category === "" ||
        !photo
    ) {

        alert("Please fill all fields.");

        return;

    }

    const imageURL = URL.createObjectURL(photo);

    document.getElementById("cardContainer").innerHTML = `

    <div class="user-card">

        <img src="${imageURL}" alt="Profile">

        <h3>${name}</h3>

        <p><b>Email:</b> ${email}</p>

        <p><b>Password:</b> ${password}</p>

        <p><b>Date of Birth:</b> ${dob}</p>

        <p><b>Category:</b> ${category}</p>

    </div>

    `;

});
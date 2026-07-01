const btn = document.getElementById("searchBtn");
const container = document.getElementById("container");

// const popup = document.getElementById("popup");
// const popupTitle = document.getElementById("popupTitle");
// const popupBody = document.getElementById("popupBody");
// const closePopup = document.getElementById("closePopup");

btn.addEventListener("click", getUser);

async function getUser() {
    const username = document.getElementById("username");

    let name = username.value.trim();
    let response = await fetch("https://api.github.com/users/" + name);
    let data = await response.json();

    container.style.display = "block";

    container.innerHTML = `
        <div class="profile">
            <div class="left">
                <img src="${data.avatar_url}" width="200">
            </div>

            <div class="right">
                <h2>${data.name || data.login}</h2>
                <h4>@${data.login}</h4>

                <p>📍 ${data.location || "Not Available"}</p>
                <p>🏢 ${data.company || "Not Available"}</p>

                <p>${data.bio || "No Bio Available"}</p>
            </div>
        </div>

        <div class="stats">
            <div class="card">
                <h3>Repository</h3>
                <a href="${data.html_url}?tab=repositories" target="_blank">
                    ${data.public_repos}
                </a>
            </div>

            <div class="card">
                <h3>Followers</h3>
                <p id="followersBtn">${data.followers}</p>
            </div>

            <div class="card">
                <h3>Following</h3>
                <p id="followingBtn">${data.following}</p>
            </div>
        </div>

        <div class="links">
            <a href="${data.html_url}" target="_blank">GitHub</a>
            <a href="${data.blog || "#"}" target="_blank">Portfolio</a>
        </div>
    `;

    document.getElementById("followersBtn").onclick = function () {
        showPopup(data.followers_url, "Followers");
    };

    document.getElementById("followingBtn").onclick = function () {
        showPopup("https://api.github.com/users/" + name + "/following", "Following");
    };
}

async function showPopup(url, title) {

    let res = await fetch(url);
    let users = await res.json();

    popup.style.display = "flex";
    popupTitle.innerText = title;
    popupBody.innerHTML = "";

    users.forEach(user => {
        popupBody.innerHTML += `
            <div class="user-row" onclick="loadUser('${user.login}')">
                <img src="${user.avatar_url}" width="40">
                <span>${user.login}</span>
            </div>
        `;
    });
}

function loadUser(name) {
    document.getElementById("username").value = name;
    popup.style.display = "none";
    getUser();
}

closePopup.onclick = function () {
    popup.style.display = "none";
};
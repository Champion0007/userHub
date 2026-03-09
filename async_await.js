async function getData() {
  const response = await fetch("https://api.github.com/users");
  const data = await response.json();
  // console.log(data);

  let parent = document.getElementById("first");
  for (let user of data) {
    const card = document.createElement("div");
    card.classList.add("user-card");

    const image = document.createElement("img");
    const h2 = document.createElement("h2");
    const p = document.createElement("p");
    const follower = document.createElement("a");
    const profile_url = document.createElement("a");

    image.src = user.avatar_url;
    h2.textContent = `User: ${user.login}`;
    p.textContent = `User ID: ${user.id}`;
    // follower.textContent = `Followers URL`;
    // follower.href = `${user.followers_url}`;
    profile_url.href = user.html_url;
    profile_url.textContent = "Visit Profile";

    card.addEventListener("click", () => {
      // profile_url.href = user.html_url;
      // card.textContent = "user faild to load";
    });

    card.append(image, h2, p, follower, profile_url);
    parent.append(card);
  }
}
// console.log(response);

getData();

// const response = await fetch("https://api.github.com/users");
// const data = await response.json();
// console.log(data);

console.log("this is a random code");

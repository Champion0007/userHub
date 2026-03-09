console.log("hello ji");

// setTimeout(() => {
//   console.log("hi how are you!!!!");
// }, 1000);
// setTimeout(() => {
//   console.log("I am fine ji......");
// }, 2000);

// fetch("https://api.github.com/users").then(() => {
//   console.log("data fetched successfully");
// });

// const p1 = fetch("https://api.github.com/users");

// const result = p1.then((res) => {
//   return res.json();
// });

// result.then((res) => {
//   console.log(res);
// });

// console.log("byee byee ji!!!");

fetch("https://api.github.com/users")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    // console.log(data);
    const parent = document.getElementById("first");
    // parent.style.display = "flex";

    for (let i = 0; i < data.length; i++) {
      const card = document.createElement("div");
      card.classList.add("user-card");

      const image = document.createElement("img");
      const h2 = document.createElement("h2");
      const p = document.createElement("p");
      const follower = document.createElement("p");

      image.src = data[i].avatar_url;
      h2.textContent = `User: ${data[i].login}`;
      p.textContent = `User ID: ${data[i].id}`;
      follower.textContent = `Followers URL: ${data[i].followers_url}`;

      card.append(image, h2, p, follower);
      parent.append(card);
    }
  })
  .catch((error) => {
    const parent = document.getElementById("first");
    parent.textContent = error.message;
    console.log(parent);
  });

// let j1 = {
//   name: "abhinav",
//   age: 25,
//   city: "delhi",
// };

// console.log(j1);

// const jsonFormat = JSON.stringify(j1);
// console.log(jsonFormat);

// let jsonformat = `{
//   "name": "abhinav",
//   "age": 20,
//   "address": "delhi"
// }`;

// const jsobject = JSON.parse(jsonformat);
// console.log(jsobject);

// levelUp <code></code>

// fetch("https://api.github.com/users")
//   .then((response) => response.json())
//   .then((data) => {
//     const parent = document.getElementById("first");

//     data.forEach((user) => {
//       // Har user ke liye extra API call
//       fetch(`https://api.github.com/users/${user.login}`)
//         .then((res) => res.json())
//         .then((fullUserData) => {
//           const card = document.createElement("div");
//           card.classList.add("user-card");

//           const image = document.createElement("img");
//           const h2 = document.createElement("h2");
//           const p = document.createElement("p");
//           const followers = document.createElement("p");
//           const repo = document.createElement("p");

//           image.src = fullUserData.avatar_url;
//           h2.textContent = `User: ${fullUserData.login}`;
//           p.textContent = `User ID: ${fullUserData.id}`;
//           followers.textContent = `Followers: ${fullUserData.followers}`;
//           repo.textContent = `Public Repos: ${fullUserData.public_repos}`;

//           card.append(image, h2, p, followers, repo);
//           parent.append(card);
//         });
//     });
//   })
//   .catch((err) => console.log(`the error is: ${err.message}`));

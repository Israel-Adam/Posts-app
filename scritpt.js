const API_URL = "https://jsonplaceholder.typicode.com/posts";
const postsContainer = document.getElementById("posts");

/* Fetch and display posts */
async function fetchPosts() {
  const res = await fetch(API_URL);
  const posts = await res.json();

  postsContainer.innerHTML = "";

  posts.slice(0, 10).forEach(post => {
    const div = document.createElement("div");
    div.className = "post-card";
    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
    `;
    postsContainer.appendChild(div);
  });
}

fetchPosts();

/* Add new post */
document.getElementById("addPostForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, body })
  });

  const newPost = await res.json();
  alert("Post added (fake API)!");
  console.log(newPost);
});

/* Update post */
document.getElementById("updatePostForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("postId").value;
  const title = document.getElementById("updateTitle").value;
  const body = document.getElementById("updateBody").value;

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, body })
  });

  const updatedPost = await res.json();
  alert("Post updated (fake API)!");
  console.log(updatedPost);
});

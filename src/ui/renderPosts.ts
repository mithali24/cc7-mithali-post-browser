import type { Post } from "../api/APIService";
import { renderComments } from "./renderComments";

export function renderPosts(posts: Post[], container: HTMLElement) {
  container.innerHTML = "";

  posts.forEach((post) => {
    const div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
      <h3><span class="post-word">POST</span> ${post.title}</h3>
      <p>${post.body}</p>
      <div class="post-actions">
        <button class="view-comments-btn" data-id="${post.id}">View Comments</button>
        <button class="refresh-btn">⟳ Refresh</button>
      </div>
      <div class="comments" id="comments-${post.id}"></div>
    `;

    // Select buttons and comments container
    const viewBtn = div.querySelector(
      ".view-comments-btn",
    ) as HTMLButtonElement;
    const refreshBtn = div.querySelector(".refresh-btn") as HTMLButtonElement;
    const commentsContainer = div.querySelector(".comments") as HTMLElement;

    // Show comments when clicking "View Comments"
    viewBtn.addEventListener("click", async () => {
      // Replace this with your API call
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${post.id}/comments`,
      );
      const comments = await response.json();
      renderComments(comments, commentsContainer);

      viewBtn.style.display = "none"; // hide view button after click
    });

    // Refresh button hides comments and shows view button again
    refreshBtn.addEventListener("click", () => {
      commentsContainer.innerHTML = "";
      viewBtn.style.display = "inline-block";
    });

    container.appendChild(div);
  });
}

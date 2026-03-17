import "./style.css";

import { APIService } from "./api/APIService";
import { CacheService } from "./services/CacheService";
import { renderPosts } from "./ui/renderPosts";
import { renderComments } from "./ui/renderComments";

const api = new APIService();

const commentCache = new CacheService();

const postContainer = document.querySelector("#posts") as HTMLElement;

const prevBtn = document.querySelector("#prev") as HTMLButtonElement;
const nextBtn = document.querySelector("#next") as HTMLButtonElement;
const pageText = document.querySelector("#page") as HTMLElement;

let posts: any[] = [];
let page = 1;
const PAGE_SIZE = 1;

async function init() {
  posts = await api.fetchPosts();

  renderPage();
}

function renderPage() {
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const pagePosts = posts.slice(start, end);

  renderPosts(pagePosts, postContainer);

  pageText.textContent = `Page ${page}`;
}

prevBtn.onclick = () => {
  if (page > 1) {
    page--;
    renderPage();
  }
};

nextBtn.onclick = () => {
  if (page * PAGE_SIZE < posts.length) {
    page++;
    renderPage();
  }
};

postContainer.addEventListener("click", async (e) => {
  const target = e.target as HTMLElement;

  if (target.tagName === "BUTTON") {
    const id = target.dataset.id!;

    let comments = commentCache.get(id);

    if (!comments) {
      comments = await api.fetchComments(Number(id));
      commentCache.set(id, comments);
    }

    const container = document.querySelector(`#comments-${id}`) as HTMLElement;

    renderComments(comments, container);
  }
});

init();

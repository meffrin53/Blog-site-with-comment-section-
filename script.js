// Load blogs from localStorage
function getBlogs() {
  return JSON.parse(localStorage.getItem('blogs')) || [];
}

function saveBlogs(blogs) {
  localStorage.setItem('blogs', JSON.stringify(blogs));
}

// ---------------- HOME PAGE ----------------
if (document.getElementById('blog-list')) {
  const blogList = document.getElementById('blog-list');
  const blogs = getBlogs();

  if (blogs.length === 0) {
    blogList.innerHTML = "<p>No blogs yet. <a href='create.html'>Create one!</a></p>";
  } else {
    blogs.forEach((blog, index) => {
      const div = document.createElement('div');
      div.className = 'blog-card';
      div.innerHTML = `
        <h2>${blog.title}</h2>
        <p>${blog.content.substring(0, 100)}...</p>
        <a href="blog.html?id=${index}">Read More</a>
      `;
      blogList.appendChild(div);
    });
  }
}

// ---------------- CREATE PAGE ----------------
if (document.getElementById('createForm')) {
  document.getElementById('createForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;

    const blogs = getBlogs();
    blogs.push({ title, content, comments: [] });
    saveBlogs(blogs);

    alert('Blog published successfully!');
    window.location.href = 'index.html';
  });
}

// ---------------- BLOG PAGE ----------------
if (document.getElementById('blog-details')) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const blogs = getBlogs();
  const blog = blogs[id];

  const blogDetails = document.getElementById('blog-details');
  blogDetails.innerHTML = `
    <div class="blog-card">
      <h2>${blog.title}</h2>
      <p>${blog.content}</p>
    </div>
  `;

  const commentsDiv = document.getElementById('comments');
  const commentForm = document.getElementById('commentForm');

  function renderComments() {
    commentsDiv.innerHTML = '';
    blog.comments.forEach(c => {
      const div = document.createElement('div');
      div.className = 'comment';
      div.innerHTML = `<strong>${c.user}</strong><p>${c.text}</p>`;
      commentsDiv.appendChild(div);
    });
  }

  renderComments();

  commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('commentUser').value;
    const text = document.getElementById('commentText').value;

    blog.comments.push({ user, text });
    blogs[id] = blog;
    saveBlogs(blogs);

    document.getElementById('commentUser').value = '';
    document.getElementById('commentText').value = '';
    renderComments();
  });
}

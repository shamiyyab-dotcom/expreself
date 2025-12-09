document.addEventListener("DOMContentLoaded", () => {
    document.body.style.opacity = 1;

    const writeArea = document.getElementById('writeArea');
    const titleInput = document.getElementById('titleInput');
    const authorInput = document.getElementById('authorInput');
    const postsContainer = document.getElementById('posts');
    const publishBtn = document.getElementById('publishBtn');
    
    // Create Dark Mode toggle button
    const modeToggle = document.createElement('button');
    modeToggle.id = 'modeToggle';
    modeToggle.textContent = '🌙 Dark Mode';
    document.body.prepend(modeToggle);

    let editingPost = null; // Track which post is being edited

    // ---------- Publish / Create Post ----------
    publishBtn.addEventListener('click', () => {
        const content = writeArea.innerText.trim();
        const title = titleInput.value.trim() || "Untitled";
        const author = authorInput.value.trim() || "Anonymous";

        if (!content) return alert("Write something before publishing!");

        // If editing
        if (editingPost) {
            editingPost.querySelector("h2").innerText = title;
            editingPost.querySelector(".author").innerText = "by " + author;
            editingPost.querySelector("p").innerText = content;

            editingPost = null; // Stop editing
        } 
        else {
            const postDiv = document.createElement('div');
            postDiv.className = "post";

            postDiv.innerHTML = `
                <h2>${title}</h2>
                <div class="author">by ${author}</div>
                <p>${content}</p>
                <button class="editBtn">Edit</button>
                <button class="deleteBtn">Delete</button>
            `;

            postsContainer.prepend(postDiv);

            // Auto delete after 1 hour (eph-pub)
            setTimeout(() => postDiv.remove(), 3600000);
        }

        // Clear fields
        writeArea.innerText = '';
        titleInput.value = '';
        authorInput.value = '';
    });

    // ---------- Edit + Delete ----------
    postsContainer.addEventListener('click', (event) => {
        const postDiv = event.target.closest(".post");

        if (!postDiv) return;

        if (event.target.classList.contains("editBtn")) {
            titleInput.value = postDiv.querySelector("h2").innerText;
            authorInput.value = postDiv.querySelector(".author").innerText.replace("by ", "");
            writeArea.innerText = postDiv.querySelector("p").innerText;

            editingPost = postDiv;
        }

        if (event.target.classList.contains("deleteBtn")) {
            postDiv.remove();
        }
    });

    // ---------- Dark Mode Toggle ----------
    modeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');

        if (document.body.classList.contains('dark')) {
            modeToggle.textContent = '☀️ Light Mode';
        } else {
            modeToggle.textContent = '🌙 Dark Mode';
        }
    });
});



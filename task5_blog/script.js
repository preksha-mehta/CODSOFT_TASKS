// Dark Mode

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});


// Search Functionality

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    let filter = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".blog-card");

    cards.forEach(card => {

        let title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });

});


// Load More Blogs

const loadMoreBtn = document.getElementById("loadMore");

loadMoreBtn.addEventListener("click", () => {

    const blogContainer = document.getElementById("blogContainer");

    const newBlogs = `
    
    <div class="blog-card">
        <img src="https://picsum.photos/400/250?4">
        <span class="tag">Business</span>
        <h3>Startup Growth Strategies</h3>
        <p>Learn practical strategies for scaling your startup.</p>
        <small>25 July 2026</small>
    </div>

    <div class="blog-card">
        <img src="https://picsum.photos/400/250?5">
        <span class="tag">Education</span>
        <h3>Online Learning Trends</h3>
        <p>How digital education is changing the future.</p>
        <small>22 July 2026</small>
    </div>

    <div class="blog-card">
        <img src="https://picsum.photos/400/250?6">
        <span class="tag">Lifestyle</span>
        <h3>Productive Daily Habits</h3>
        <p>Boost your productivity with simple daily routines.</p>
        <small>20 July 2026</small>
    </div>

    `;

    blogContainer.insertAdjacentHTML("beforeend", newBlogs);

    loadMoreBtn.textContent = "All Blogs Loaded";
    loadMoreBtn.disabled = true;

});
// Get all tab buttons and product grids
const tabButtons = document.querySelectorAll(".tab-btn")
const productGrids = document.querySelectorAll(".product-grid")

// Add click event listener to each tab button
tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Get the category from data attribute
    const category = button.getAttribute("data-category")

    // Remove active class from all buttons and grids
    tabButtons.forEach((btn) => btn.classList.remove("active"))
    productGrids.forEach((grid) => grid.classList.remove("active"))

    // Add active class to clicked button
    button.classList.add("active")

    // Show corresponding product grid
    const targetGrid = document.getElementById(category)
    if (targetGrid) {
      targetGrid.classList.add("active")
    }
  })
})

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const extensionCards = document.querySelectorAll(".extension-card");
  const themeToggle = document.querySelector(".btn1");
  const themeIcon = document.querySelector(".img2");
  const emptyState = document.getElementById("emptyState");
  const emptyStateMessage = document.getElementById("emptyStateMessage");

  // Set initial active filter if none exists
  if (!document.querySelector(".filter-btn.active")) {
    document.querySelector('[data-filter="all"]').classList.add("active");
  }

  // Filter functionality
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      const filter = this.getAttribute("data-filter");
      let visibleCount = 0;

      // Filter cards based on switch state
      extensionCards.forEach((card) => {
        const switchInput = card.querySelector('input[type="checkbox"]');
        const isActive = switchInput.checked;

        if (filter === "all") {
          card.style.display = "flex";
          visibleCount++;
        } else if (filter === "active" && isActive) {
          card.style.display = "flex";
          visibleCount++;
        } else if (filter === "inactive" && !isActive) {
          card.style.display = "flex";
          visibleCount++;
        } else {
          card.style.display = "none";
        }
      });

      // Update empty state message based on filter
      updateEmptyState(visibleCount, filter);
    });
  });

  // Remove button functionality
  const removeButtons = document.querySelectorAll(".extension-switch button");
  removeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const card = this.closest(".extension-card");
      card.remove();
      checkEmptyState();
    });
  });

  // Theme toggle functionality
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    // Update icon based on current theme
    if (document.body.classList.contains("light-mode")) {
      themeIcon.src = "icon-moon.svg";
    } else {
      themeIcon.src = "icon-sun.svg";
    }
  });

  // Function to check empty state - FIXED VERSION
  function checkEmptyState() {
    const visibleCards = Array.from(extensionCards).filter((card) => {
      return (
        card.isConnected && window.getComputedStyle(card).display !== "none"
      );
    });

    const activeFilterButton = document.querySelector(".filter-btn.active");
    const activeFilter = activeFilterButton
      ? activeFilterButton.getAttribute("data-filter")
      : "all";

    updateEmptyState(visibleCards.length, activeFilter);
  }

  // Function to update empty state
  function updateEmptyState(visibleCount, filter) {
    if (visibleCount === 0) {
      emptyState.style.display = "block";

      // Set appropriate message based on filter
      if (filter === "active") {
        emptyStateMessage.textContent = "You don't have any active extensions.";
      } else if (filter === "inactive") {
        emptyStateMessage.textContent =
          "You don't have any inactive extensions.";
      } else {
        emptyStateMessage.textContent = "You don't have any extensions yet.";
      }
    } else {
      emptyState.style.display = "none";
    }
  }

  // Trigger initial filter to show correct cards - FIXED
  const initialFilter = document.querySelector(".filter-btn.active");
  if (initialFilter) {
    // Simulate a click to apply the filter
    initialFilter.dispatchEvent(new MouseEvent("click"));
  }
});

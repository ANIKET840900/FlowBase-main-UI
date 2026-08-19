document.addEventListener("DOMContentLoaded", function () {
    // 1. SCROLL REVEAL (IntersectionObserver)
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

    // 2. INTERACTIVE DASHBOARD CARD (Hero Demo)
    const tasks = document.querySelectorAll(".interactive-task");
    const progressBar = document.getElementById("progressBar");
    const progressPercentage = document.getElementById("progressPercentage");
    const taskCountLabel = document.getElementById("taskCount");
    const toastTitle = document.getElementById("toastTitle");
    const toastSubtitle = document.getElementById("toastSubtitle");
    const toastCard = document.getElementById("statusToast");

    function updateDashboardState() {
        const total = tasks.length;
        let completedCount = 0;

        tasks.forEach(task => {
            if (task.getAttribute("data-completed") === "true") {
                completedCount++;
            }
        });

        const pct = Math.round((completedCount / total) * 100);
        
        if (progressBar) progressBar.style.width = pct + "%";
        if (progressPercentage) progressPercentage.textContent = pct + "%";
        if (taskCountLabel) taskCountLabel.textContent = `${completedCount} of ${total} completed`;

        if (toastCard) {
            toastCard.classList.remove("pulse-active");
            void toastCard.offsetWidth; // Trigger reflow
            toastCard.classList.add("pulse-active");

            if (completedCount === total) {
                toastTitle.textContent = "Sprint Completed! 🎉";
                toastSubtitle.textContent = "All milestones cleared";
                triggerEasterEgg("Sprint Completed! You discovered the interactive product flow.");
            } else {
                toastTitle.textContent = "Task Updated";
                toastSubtitle.textContent = `${pct}% of sprint milestones finished`;
            }
        }
    }

    tasks.forEach(task => {
        task.addEventListener("click", function () {
            const isDone = this.getAttribute("data-completed") === "true";
            const checkIcon = this.querySelector(".task-check");
            const statusSpan = this.querySelector(".task-status");

            if (isDone) {
                this.setAttribute("data-completed", "false");
                this.classList.remove("completed");
                checkIcon.innerHTML = "";
                statusSpan.textContent = "In progress";
            } else {
                this.setAttribute("data-completed", "true");
                this.classList.add("completed");
                checkIcon.innerHTML = '<i class="bi bi-check-lg"></i>';
                statusSpan.textContent = "Done";
            }

            updateDashboardState();
        });
    });

    // 3. EASTER EGG: Key sequence trigger ("flow")
    let keyBuffer = [];
    const secretCode = "flow";

    window.addEventListener("keydown", function (e) {
        keyBuffer.push(e.key.toLowerCase());
        if (keyBuffer.length > secretCode.length) {
            keyBuffer.shift();
        }

        if (keyBuffer.join("") === secretCode) {
            triggerEasterEgg("✨ Easter Egg unlocked: Built with craft for Acdyon Engineering!");
            keyBuffer = [];
        }
    });

    function triggerEasterEgg(message) {
        const existing = document.querySelector(".easter-egg-banner");
        if (existing) existing.remove();

        const banner = document.createElement("div");
        banner.className = "easter-egg-banner";
        banner.innerHTML = `<i class="bi bi-stars text-warning"></i> <span>${message}</span>`;
        document.body.appendChild(banner);

        setTimeout(() => {
            banner.style.opacity = "0";
            banner.style.transition = "opacity 0.5s ease";
            setTimeout(() => banner.remove(), 500);
        }, 4000);
    }
});
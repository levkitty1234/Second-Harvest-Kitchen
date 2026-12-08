document.querySelectorAll(".menu-toggle").forEach(menuToggle => {
  const navLinks = document.getElementById(menuToggle.getAttribute("aria-controls"));
  if (!navLinks) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("open", !isOpen);
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }));
});

const rewardDialog = document.querySelector("#reward-dialog");
if (rewardDialog) {
  document.querySelectorAll(".select-reward").forEach(button => button.addEventListener("click", () => {
    document.querySelector("#pledge-name").textContent = button.dataset.reward;
    document.querySelector("#pledge-amount").textContent = button.dataset.amount + " AUD";
    rewardDialog.showModal();
  }));
  document.querySelector("#pledge-confirm").addEventListener("click", () => rewardDialog.close());
  document.querySelector(".dialog-close").addEventListener("click", () => rewardDialog.close());
  rewardDialog.addEventListener("click", event => {
    if (event.target === rewardDialog) rewardDialog.close();
  });
}

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

document.querySelector(".share-button")?.addEventListener("click", async () => {
  const shareData = {
    title: "Second Harvest Kitchen",
    text: "Help rescue good food and share it with our community.",
    url: window.location.origin + window.location.pathname.replace(/[^/]*$/, "")
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") showToast("Sorry, sharing didn’t work this time.");
    }
  } else if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(shareData.url);
      showToast("Campaign link copied — thanks for spreading the word!");
    } catch {
      showToast("Sorry, we couldn’t copy the link. You can copy it from your browser’s address bar.");
    }
  } else {
    showToast("Copy this page’s address to share the campaign with a friend.");
  }
});

document.querySelector("#newsletter-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const email = document.querySelector("#newsletter-email");
  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }
  document.querySelector("#form-message").textContent = "Thanks for being here! Newsletter sign-up isn’t connected just yet.";
  email.value = "";
});

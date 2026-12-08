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

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

const videoPromptButton = document.querySelector("#copy-video-prompt");
if (videoPromptButton) {
  videoPromptButton.addEventListener("click", async () => {
    const prompt = document.querySelector("#video-prompt").textContent.trim();
    if (!navigator.clipboard || !window.isSecureContext) {
      showToast("Select the prompt text and copy it to use in your video tool.");
      return;
    }
    try {
      await navigator.clipboard.writeText(prompt);
      showToast("Video prompt copied — ready to paste into your AI video tool.");
    } catch {
      showToast("Couldn’t copy the prompt. Select the text and copy it instead.");
    }
  });
}

const pledgeForm = document.querySelector("#demo-pledge-form");
if (pledgeForm) {
  const pledges = {
    "kitchen-15": { name: "The Wonky Veggie Hero", amount: "$15 AUD" },
    "kitchen-40": { name: "The Lunchtime Regular", amount: "$40 AUD" },
    "kitchen-100": { name: "The Zero-Waste Chef", amount: "$100 AUD" },
    "serve-10": { name: "The Mystery Box Sponsor", amount: "$10 AUD" },
    "serve-25": { name: "The Second Serve Supporter", amount: "$25 AUD" }
  };
  const rewardId = new URLSearchParams(window.location.search).get("reward");
  const selectedPledge = Object.hasOwn(pledges, rewardId) ? pledges[rewardId] : null;
  if (!selectedPledge) {
    pledgeForm.hidden = true;
    document.querySelector("#pledge-error").hidden = false;
    document.querySelector("#pledge-name").textContent = "No reward selected";
    document.querySelector("#pledge-amount").textContent = "—";
  } else {
    document.querySelector("#pledge-name").textContent = selectedPledge.name;
    document.querySelector("#pledge-amount").textContent = selectedPledge.amount;
    pledgeForm.addEventListener("submit", event => {
      event.preventDefault();
      document.querySelector("#transaction-receipt-id").textContent = "DEMO-" + Date.now().toString(36).toUpperCase();
      pledgeForm.hidden = true;
      const receipt = document.querySelector("#transaction-receipt");
      receipt.hidden = false;
      receipt.focus();
    });
  }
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

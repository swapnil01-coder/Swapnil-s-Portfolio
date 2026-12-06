// স্ক্রল করলে এলিমেন্ট ধীরে ধীরে নিচ থেকে উঠে আসবে
const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // একবারই অ্যানিমেট হবে
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));





// ===== Contact form =====
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const action = contactForm.getAttribute("action");
  const data = new FormData(contactForm);

  // Formspree এখনো সেট না করলে: ইমেইল অ্যাপ খুলে মেসেজ পাঠানোর অপশন দেবে
  if (action.includes("YOUR_FORM_ID")) {
    const subject = encodeURIComponent("Portfolio Message from " + data.get("name"));
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\n\n" + data.get("message")
    );
    window.location.href =
      "mailto:swapnilswapnildas822@gmail.com?subject=" + subject + "&body=" + body;
    return;
  }

  formStatus.className = "form-status";
  formStatus.textContent = "Sending...";

  try {
    const res = await fetch(action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      formStatus.textContent = "ধন্যবাদ! আপনার মেসেজ পাঠানো হয়েছে।";
      formStatus.classList.add("success");
      contactForm.reset();
    } else {
      throw new Error("failed");
    }
  } catch (err) {
    formStatus.textContent = "মেসেজ পাঠানো যায়নি, আবার চেষ্টা করুন।";
    formStatus.classList.add("error");
  }
});
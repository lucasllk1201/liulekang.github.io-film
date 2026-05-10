const filters = Array.from(document.querySelectorAll(".filter"));
const cases = Array.from(document.querySelectorAll(".case-card"));
const replayButtons = Array.from(document.querySelectorAll(".story-play"));
const reelProgress = document.querySelector(".reel-progress span");

const updateReelProgress = () => {
  if (!reelProgress) {
    return;
  }

  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  reelProgress.style.width = `${Math.min(1, Math.max(0, progress)) * 100}%`;
};

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filters.forEach((item) => item.classList.toggle("active", item === button));

    cases.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !tags.includes(filter));
    });
  });
});

replayButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const story = button.closest(".video-story");
    const video = story?.querySelector(".cartoon-video");

    if (!video) {
      return;
    }

    const freshVideo = video.cloneNode(true);
    video.replaceWith(freshVideo);
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(
  ".scene, .section, .proof-strip article, .bridge-map article, .case-card, .lab-console, .video-story, .build-list article"
).forEach((element) => {
  observer.observe(element);
});

window.addEventListener("scroll", updateReelProgress, { passive: true });
window.addEventListener("resize", updateReelProgress);
updateReelProgress();

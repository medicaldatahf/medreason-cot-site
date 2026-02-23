const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index * 0.08, 0.32)}s`;
  observer.observe(el);
});

function renderTeamMembers() {
  const teamGrid = document.getElementById("team-grid");
  if (!teamGrid) return;

  const members = Array.isArray(window.teamMembers) ? window.teamMembers : [];

  if (members.length === 0) {
    teamGrid.innerHTML = '<article class="card team-card"><p>No team member data yet. Please edit <code>team-data.js</code>.</p></article>';
    return;
  }

  teamGrid.innerHTML = members
    .map(
      (member) => `
      <article class="card team-card">
        <p class="role">${member.role ?? "Team Member"}</p>
        <h3>${member.name ?? "Unnamed"}</h3>
        <p>${member.bio ?? ""}</p>
      </article>
    `
    )
    .join("");
}

renderTeamMembers();

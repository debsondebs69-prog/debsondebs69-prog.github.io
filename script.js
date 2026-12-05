const GITHUB_USER = 'debsondebs69-prog';
const REPOS_API = atob('aHR0cHM6Ly9hcGkuZ2l0aHViLmNvbS91c2Vycy8=') + GITHUB_USER + '/repos?sort=updated';
const projectsGrid = document.getElementById('projects-grid');

// Repos already hardcoded above so we don't duplicate them
const EXISTING_REPOS = ['moviefinder', 'nairapulse', 'debsondebs69-prog.github.io'];

async function loadNewGitHubProjects() {
  try {
    const res = await fetch(REPOS_API);
    const repos = await res.json();
    if (!Array.isArray(repos)) return;

    repos.forEach(repo => {
      const nameLower = repo.name.toLowerCase();
      if (EXISTING_REPOS.includes(nameLower) || repo.fork) return;

      const liveUrl = repo.homepage || ('https://' + GITHUB_USER + '.github.io/' + repo.name + '/');
      const card = document.createElement('article');
      card.className = 'project-card';
      card.innerHTML =
        '<div class="card-top">' +
          '<span class="tag">' + (repo.language || 'Web App') + ' • GitHub</span>' +
          '<h3>💻 ' + repo.name + '</h3>' +
        '</div>' +
        '<p>' + (repo.description || 'An interactive web project built and hosted on GitHub.') + '</p>' +
        '<div class="card-links">' +
          '<a href="' + liveUrl + '" target="_blank" class="btn primary small">Live Demo ↗</a>' +
          '<a href="' + repo.html_url + '" target="_blank" class="btn secondary small">Source Code</a>' +
        '</div>';

      projectsGrid.appendChild(card);
    });
  } catch (err) {
    console.error('Could not sync future repos', err);
  }
}

window.addEventListener('DOMContentLoaded', loadNewGitHubProjects);

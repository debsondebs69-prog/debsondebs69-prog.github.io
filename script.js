const GITHUB_USER = 'debsondebs69-prog';
const GH_BASE = ['https:/', 'github.com', GITHUB_USER].join('/');
const REPOS_API = ['https:/', 'https://github.com', 'users', GITHUB_USER, 'repos?sort=updated'].join('/');
const projectsGrid = document.getElementById('projects-grid');

document.getElementById('gh-hero-link').href = GH_BASE;
document.getElementById('gh-contact-link').href = GH_BASE;
document.getElementById('gh-movie-link').href = GH_BASE + '/moviefinder';
document.getElementById('gh-naira-link').href = GH_BASE + '/nairapulse';

const EXISTING_REPOS = ['moviefinder', 'nairapulse', 'debsondebs69-prog.github.io'];

async function loadNewGitHubProjects() {
  try {
    const res = await fetch(REPOS_API);
    const repos = await res.json();
    if (!Array.isArray(repos)) return;

    repos.forEach(repo => {
      const nameLower = repo.name.toLowerCase();
      if (EXISTING_REPOS.includes(nameLower) || repo.fork) return;

      const liveUrl = repo.homepage || ('/' + repo.name + '/');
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

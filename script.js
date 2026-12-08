const GITHUB_USER = 'FerB22';

document.getElementById('year').textContent = new Date().getFullYear();

async function cargarEstadisticasGitHub() {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`)
    ]);

    if (userRes.ok) {
      const user = await userRes.json();
      if (typeof user.public_repos === 'number') {
        document.getElementById('stat-repos').textContent = user.public_repos;
      }
      if (typeof user.followers === 'number') {
        document.getElementById('stat-followers').textContent = user.followers;
      }
      if (user.avatar_url) {
        document.getElementById('gh-avatar').src = user.avatar_url;
      }
    }

    if (reposRes.ok) {
      const repos = await reposRes.json();
      if (Array.isArray(repos)) {
        const totalStars = repos.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
        const lenguajes = new Set(repos.map((r) => r.language).filter(Boolean));

        document.getElementById('stat-stars').textContent = totalStars;
        if (lenguajes.size > 0) {
          document.getElementById('stat-langs').textContent = lenguajes.size;
        }
      }
    }
  } catch (error) {
    // Mantiene los valores de respaldo si no hay conexión o se supera el límite de la API
    console.warn('No se pudieron cargar las estadísticas en vivo de GitHub:', error);
  }
}

cargarEstadisticasGitHub();

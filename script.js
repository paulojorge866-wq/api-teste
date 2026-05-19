async function buscarUsuario() {
  const input = document.getElementById("input-usuario");
  const usuario = input.value.trim();
  const resultado = document.getElementById("resultado");

  if (usuario === "") return;

  resultado.innerHTML = "<p>Carregando...</p>";

  try {
    const resposta = await fetch(`https://api.github.com/users/${usuario}`);
    const dados = await resposta.json();

    if (dados.message === "Not Found") {
      resultado.innerHTML = "<p>Usuário não encontrado!</p>";
      return;
    }

    resultado.innerHTML = `
      <div class="perfil">
        <img src="${dados.avatar_url}" alt="Foto de ${dados.name}" />
        <h2>${dados.name || dados.login}</h2>
        <p>${dados.bio || "Sem biografia"}</p>
        <p>📦 Repositórios: ${dados.public_repos}</p>
        <p>👥 Seguidores: ${dados.followers}</p>
        <a href="${dados.html_url}" target="_blank">Ver perfil no GitHub</a>
      </div>
    `;
  } catch {
    resultado.innerHTML = "<p>Erro ao buscar usuário!</p>";
  }
}

document.getElementById("input-usuario").addEventListener("keypress", function(e) {
  if (e.key === "Enter") buscarUsuario();
});
//carregando todas as notas
async function carregarNotas(params) {
    const response = await fetch('/notas');
    const notas = await response.json();

    const lista = document.getElementById('lista');
    lista.innerHTML = "";

    notas.forEach(nota => {
        const div = document.createElement('div');
        div.className = 'nota'
        
        div.innerHTML = `
        <h2>${nota.titulo}</h2>
        <p>${nota.conteudo}</p>
        <div class="action">
            <button onclick="editarNota(${nota.id})">Editar</button>
            <button onclick="deletarNota(${nota.id})">Excluir</button>
        `;
        lista.append(div);
    });
}

// ========== CRIAR NOTA (POST) ==========
async function salvarNota() {
  const titulo = document.getElementById('titulo').value;
  const conteudo = document.getElementById('conteudo').value;

  if (!titulo.trim() || !conteudo.trim()) {
    alert("Preencha o título e o conteúdo!");
    return;
  }

  await fetch('/notas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, conteudo })
  });

  document.getElementById('titulo').value = "";
  document.getElementById('conteudo').value = "";

  carregarNotas();
}

// ========== EDITAR NOTA (PUT) ==========
async function editarNota(id) {
  const novoTitulo = prompt("Novo título:");
  const novoConteudo = prompt("Novo conteúdo:");

  if (!novoTitulo || !novoConteudo) {
    alert("Não pode deixar vazio.");
    return;
  }

  await fetch(`/notas/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titulo: novoTitulo,
      conteudo: novoConteudo
    })
  });

  carregarNotas();
}

// ========== EXCLUIR NOTA (DELETE) ==========
async function deletarNota(id) {
  const confirmar = confirm("Tem certeza que deseja excluir essa nota?");
  if (!confirmar) return;

  await fetch(`/notas/${id}`, {
    method: "DELETE"
  });

  carregarNotas();
}

// Quando a página abrir
document.addEventListener("DOMContentLoaded", carregarNotas);

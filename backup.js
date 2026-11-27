// backup.js - Salva e restaura todo o localStorage do ORDENA

function exportarBackup() {
  const dados = {};
  for (let i = 0; i < localStorage.length; i++) {
    const chave = localStorage.key(i);
    dados[chave] = localStorage.getItem(chave);
  }

  const blob = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  
  const dataAtual = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = ordena-backup-${dataAtual}.json;
  a.click();
  URL.revokeObjectURL(url);
}

function importarBackup(event) {
  const arquivo = event.target.files[0];
  if (!arquivo) return;

  const leitor = new FileReader();
  leitor.onload = function (e) {
    try {
      const dados = JSON.parse(e.target.result);
      if (!confirm("Isso vai substituir os dados atuais do navegador pelo backup. Deseja continuar?")) {
        return;
      }
      localStorage.clear();
      Object.keys(dados).forEach((chave) => {
        localStorage.setItem(chave, dados[chave]);
      });
      alert("Backup restaurado com sucesso! A página será recarregada.");
      location.reload();
    } catch (erro) {
      alert("Erro ao ler o arquivo de backup. Verifique se é um .json válido.");
    }
  };
  leitor.readAsText(arquivo);
}

// Injeta os botões automaticamente no canto inferior direito
window.addEventListener("DOMContentLoaded", () => {
  const container = document.createElement("div");
  container.style.cssText = "position:fixed; bottom:15px; right:15px; z-index:9999; display:flex; gap:8px;";

  const btnExportar = document.createElement("button");
  btnExportar.textContent = "💾 Salvar Backup";
  btnExportar.style.cssText = "padding:8px 12px; background:#1e3a8a; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:bold;";
  btnExportar.onclick = exportarBackup;

  const inputImportar = document.createElement("input");
  inputImportar.type = "file";
  inputImportar.accept = ".json";
  inputImportar.style.display = "none";
  inputImportar.onchange = importarBackup;

  const btnImportar = document.createElement("button");
  btnImportar.textContent = "📂 Carregar Backup";
  btnImportar.style.cssText = "padding:8px 12px; background:#047857; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:bold;";
  btnImportar.onclick = () => inputImportar.click();

  container.appendChild(btnExportar);
  container.appendChild(btnImportar);
  container.appendChild(inputImportar);
  document.body.appendChild(container);
});

// Cole este código em: Planilha Google > Extensões > Apps Script.
// Ele recebe o que os convidados enviam e grava em duas abas:
// "Presenças" e "Presentes". As abas são criadas sozinhas.

const ABAS = {
  presenca: {
    nome: 'Presenças',
    colunas: ['Recebido em', 'Nome', 'Telefone', 'E-mail', 'Vai?', 'Acompanhantes', 'Nomes dos acompanhantes', 'Recado'],
    linha: d => [d.nome, d.telefone, d.email, d.vai, d.acompanhantes, d.nomes, d.recado]
  },
  presente: {
    nome: 'Presentes',
    colunas: ['Recebido em', 'Quem deu', 'Presente', 'Valor informado (R$)', 'Recado'],
    linha: d => [d.nome, d.presente, d.valor, d.recado]
  }
};

function doPost(e) {
  const trava = LockService.getScriptLock();
  try {
    trava.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    const aba = ABAS[d.tipo];
    if (!aba || !String(d.nome || '').trim()) return responder({ ok: false });

    const arquivo = SpreadsheetApp.getActiveSpreadsheet();
    let folha = arquivo.getSheetByName(aba.nome);
    if (!folha) {
      folha = arquivo.insertSheet(aba.nome);
      folha.appendRow(aba.colunas);
      folha.getRange(1, 1, 1, aba.colunas.length).setFontWeight('bold');
      folha.setFrozenRows(1);
    }
    folha.appendRow([new Date()].concat(aba.linha(d).map(texto)));
    return responder({ ok: true });
  } catch (erro) {
    console.error(erro);
    return responder({ ok: false });
  } finally {
    trava.releaseLock();
  }
}

// Abrir o endereço no navegador mostra esta mensagem: serve para testar.
function doGet() {
  return ContentService.createTextOutput('A lista do casamento está ligada.');
}

// Limita o tamanho e impede que um texto enviado vire fórmula na planilha.
function texto(v) {
  const s = String(v == null ? '' : v).slice(0, 1000);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function responder(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

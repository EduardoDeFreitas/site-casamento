/** @OnlyCurrentDoc */
// Cole este código em: Planilha Google > Extensões > Apps Script.
// Depois rode a função "ligar" uma vez. Ela cria as abas, liga o envio
// diário dos pedidos de confirmação e manda o link da caixinha por e-mail.

const SITE = 'https://eduardodefreitas.github.io/site-casamento/';
const DATA = '2027-11-27';            // dia do casamento, ano-mês-dia
const FUSO = 'America/Sao_Paulo';
const RESERVA = 25;                   // e-mails por dia guardados para avisar os noivos

const ABAS = {
  'Presenças': ['Código', 'Recebido em', 'Nome', 'Telefone', 'E-mail', 'Vai?', 'Acompanhantes', 'Nomes dos acompanhantes', 'Recado',
    '1ª confirmação (site)', '2ª confirmação (100 dias)', '3ª confirmação (1 mês)', 'Pedimos a 2ª em', 'Pedimos a 3ª em'],
  'Presentes': ['Recebido em', 'Quem deu', 'Presente', 'Valor informado (R$)', 'Recado'],
  'Avisos': ['Quando', 'Tipo', 'Nome', 'Texto'],
  'Ajustes': ['Ajuste', 'Valor']
};
// Posição de cada coluna da aba "Presenças".
const P = { codigo: 0, recebido: 1, nome: 2, telefone: 3, email: 4, vai: 5, acomp: 6, nomes: 7, recado: 8, feita: [null, 9, 10, 11], pedida: [null, null, 12, 13] };

/* ── rode uma vez ── */
function ligar() {
  Object.keys(ABAS).forEach(folha);
  const ajustes = folha('Ajustes');
  if (ajustes.getLastRow() < 2) {
    ajustes.appendRow(['Nomes do casal', '']);
    ajustes.appendRow(['Outros e-mails que recebem os avisos', '']);
  }
  const guardado = PropertiesService.getScriptProperties();
  if (!guardado.getProperty('CHAVE')) guardado.setProperty('CHAVE', codigoNovo() + codigoNovo());
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'lembrar').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('lembrar').timeBased().everyDays(1).atHour(10).inTimezone(FUSO).create();
  const m = marcos();
  avisarNoivos('A caixinha dos noivos está ligada', [
    'Este é o link secreto da caixinha. Guarde nos favoritos: quem tiver este link vê a lista com os dados dos convidados.',
    `Os pedidos de confirmação saem sozinhos em ${br(m[2])} (100 dias antes) e em ${br(m[3])} (1 mês antes).`
  ]);
}

// Rode se o link da caixinha cair em mãos erradas: o antigo para de funcionar.
function trocarLink() {
  PropertiesService.getScriptProperties().deleteProperty('CHAVE');
  ligar();
}

/* ── o que o site envia ── */
const ACOES = { presenca, presente, convite, reconfirma, caixinha };

function doPost(e) {
  const trava = LockService.getScriptLock();
  let r;
  try {
    trava.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    r = Object.prototype.hasOwnProperty.call(ACOES, d.tipo) ? ACOES[d.tipo](d) : { ok: false };
    SpreadsheetApp.flush();
  } catch (erro) {
    console.error(erro);
    r = { ok: false };
  } finally {
    trava.releaseLock();
  }
  // Os e-mails saem depois de gravar: se um falhar, a resposta já está salva.
  const depois = r.depois || [];
  delete r.depois;
  depois.forEach(tenta);
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

// Abrir o endereço no navegador mostra esta mensagem: serve para testar.
function doGet() {
  return ContentService.createTextOutput('A lista do casamento está ligada.');
}

// 1ª confirmação, feita no site.
function presenca(d) {
  const nome = linha(d.nome, 120), email = linha(d.email, 160), telefone = linha(d.telefone, 24);
  if (nome.length < 3 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(email) || digitos(telefone).length < 10 || !/^(Sim|Não)$/.test(d.vai)) return { ok: false };
  const f = folha('Presenças'), todas = f.getDataRange().getValues();
  // Mesma pessoa respondendo de novo: atualiza a linha em vez de repetir.
  const i = todas.findIndex((g, k) => k > 0 && semAcento(g[P.nome]) === semAcento(nome)
    && (String(g[P.email]).toLowerCase() === email.toLowerCase() || digitos(g[P.telefone]) === digitos(telefone)));
  const novo = i < 0, g = novo ? ABAS['Presenças'].map(() => '') : todas[i];
  if (novo) { g[P.codigo] = codigoNovo(); g[P.recebido] = new Date(); }
  g[P.nome] = nome; g[P.telefone] = telefone; g[P.email] = email;
  g[P.recado] = String(d.recado || '').slice(0, 800) || g[P.recado];
  responde(g, d);
  grava(f, novo ? f.getLastRow() + 1 : i + 1, g);

  const vai = g[P.vai] === 'Sim';
  const texto = (vai ? 'vai ao casamento' + mais(g) : 'não vai poder ir') + (novo ? '' : ' (respondeu de novo)');
  anota(vai ? 'vai' : 'nao', nome, texto);
  const depois = [() => avisarNoivos(`${nome} ${texto}`, dados(g))];
  if (novo) depois.push(() => { if (MailApp.getRemainingDailyQuota() > RESERVA) boasVindas(g); });
  return { ok: true, depois };
}

// A página de reconfirmar pergunta de quem é o convite.
function convite(d) {
  const a = acha(d.codigo);
  if (!a) return { ok: false, motivo: 'codigo' };
  const g = a.g, etapa = etapaDe(hoje());
  return { ok: true, nome: primeiro(g), vai: g[P.vai], acompanhantes: Number(g[P.acomp]) || 0, nomes: String(g[P.nomes]), etapa, feita: g[P.vai] === 'Sim' && !!g[P.feita[etapa]] };
}

// 2ª e 3ª confirmações, e também mudanças de ideia.
function reconfirma(d) {
  const a = acha(d.codigo);
  if (!a || !/^(Sim|Não)$/.test(d.vai)) return { ok: false, motivo: a ? '' : 'codigo' };
  const g = a.g, antes = g[P.vai], etapa = etapaDe(hoje()), primeiraVez = !g[P.feita[etapa]];
  responde(g, d);
  grava(a.f, a.n, g);
  const vai = g[P.vai] === 'Sim';
  const texto = !vai ? (antes === 'Sim' ? 'avisou que não vai mais' : 'continua sem poder ir')
    : antes !== 'Sim' ? 'mudou de ideia e agora vai' + mais(g)
    : etapa > 1 && primeiraVez ? `confirmou pela ${etapa}ª vez` + mais(g) : 'atualizou a resposta e vai' + mais(g);
  anota(vai ? 'confirmou' : 'nao', g[P.nome], texto);
  return { ok: true, depois: [() => avisarNoivos(`${g[P.nome]} ${texto}`, dados(g))] };
}

function presente(d) {
  const nome = linha(d.nome, 120), item = linha(d.presente, 160), valor = linha(d.valor, 20), recado = String(d.recado || '').slice(0, 800);
  if (!nome || !item) return { ok: false };
  folha('Presentes').appendRow([new Date(), nome, item, valor, recado].map(celula));
  const texto = `disse que deu "${item}" (R$ ${valor})`;
  anota('presente', nome, texto + (recado ? `: ${recado}` : ''));
  return { ok: true, depois: [() => avisarNoivos(`${nome} mandou um presente`, [`${nome} ${texto}.`, recado, 'Confira no banco se o Pix caiu.'])] };
}

// Tudo o que a caixinha mostra. Só responde a quem tem a chave do link.
function caixinha(d) {
  const chave = PropertiesService.getScriptProperties().getProperty('CHAVE');
  if (!chave || String(d.chave || '') !== chave) return { ok: false, motivo: 'chave' };
  const ms = v => ehData(v) ? v.getTime() : 0, corpo = n => folha(n).getDataRange().getValues().slice(1);
  return {
    ok: true, hoje: hoje(), etapa: etapaDe(hoje()), faltam: faltam(), marcos: marcos(),
    planilha: SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    convidados: corpo('Presenças').filter(g => g[P.nome]).map(g => ({
      codigo: g[P.codigo], nome: String(g[P.nome]), telefone: String(g[P.telefone]), email: String(g[P.email]), vai: g[P.vai],
      acompanhantes: Number(g[P.acomp]) || 0, nomes: String(g[P.nomes]), recado: String(g[P.recado]), recebido: ms(g[P.recebido]),
      confirmou: [1, 2, 3].map(e => ms(g[P.feita[e]])), pedido: [2, 3].map(e => ms(g[P.pedida[e]]))
    })),
    avisos: corpo('Avisos').slice(-300).reverse().map(a => ({ quando: ms(a[0]), tipo: a[1], nome: String(a[2]), texto: String(a[3]) }))
  };
}

/* ── todo dia, às 10h ── */
function lembrar() {
  const etapa = etapaDe(hoje()), dias = faltam();
  if (etapa < 2 || dias < 1) return;
  const f = folha('Presenças');
  let enviados = 0;
  for (const g of f.getDataRange().getValues().slice(1)) {
    if (g[P.vai] !== 'Sim' || g[P.feita[etapa]] || g[P.pedida[etapa]] || !g[P.codigo]) continue;
    // O Google limita os e-mails por dia. Quem ficar de fora recebe amanhã.
    if (MailApp.getRemainingDailyQuota() <= RESERVA) break;
    const foi = tenta(() => manda(g[P.email], `${dias === 1 ? 'Falta 1 dia' : `Faltam ${dias} dias`}! Você ainda vem?`, `Oi, ${primeiro(g)}!`, [
      `${dias === 1 ? 'Falta só 1 dia' : `Faltam só ${dias} dias`} para o nosso casamento, em ${br(DATA)}.`,
      `Você já tinha dito que vem${mais(g)}. Confirma mais uma vez para a gente fechar a lista?`
    ], 'Confirmar minha presença', convitePara(g)));
    if (!foi) continue;
    const a = acha(g[P.codigo]);
    if (a) a.f.getRange(a.n, P.pedida[etapa] + 1).setValue(new Date());
    enviados++;
  }
  if (enviados) anota('pedido', '', `Pedimos a ${etapa}ª confirmação por e-mail para ${enviados} ${enviados === 1 ? 'convidado' : 'convidados'}`);
}

/* ── e-mails ── */
function boasVindas(g) {
  const vai = g[P.vai] === 'Sim', m = marcos(), h = hoje();
  const datas = [[m[2], 'faltando 100 dias'], [m[3], 'faltando 1 mês']].filter(x => x[0] > h).map(x => `em ${br(x[0])} (${x[1]})`);
  manda(g[P.email], vai ? `Presença confirmada para ${br(DATA)}` : 'Recebemos sua resposta', `Oi, ${primeiro(g)}!`, vai ? [
    `Anotamos aqui: você vem no nosso casamento${mais(g)}, em ${br(DATA)}.`,
    datas.length ? `Para a gente fechar a lista direitinho, você vai receber mais ${datas.length === 1 ? 'um pedido' : 'dois pedidos'} de confirmação neste e-mail: ${datas.join(' e ')}.` : '',
    'Se algo mudar antes disso, avise pelo botão.'
  ] : ['Obrigado por avisar. Vamos sentir sua falta!', 'Se os planos mudarem, é só responder de novo pelo botão.'], 'Mudar minha resposta', convitePara(g));
}

function avisarNoivos(titulo, linhas) {
  const para = [Session.getEffectiveUser().getEmail()].concat(ajuste('Outros e-mails que recebem os avisos').split(/[\s,;]+/)).filter(x => /@/.test(x));
  const chave = PropertiesService.getScriptProperties().getProperty('CHAVE');
  manda(para.join(','), titulo, titulo, linhas, 'Abrir a caixinha', chave ? `${SITE}noivos.html#${chave}` : '');
}

function manda(para, assunto, titulo, linhas, botao, link) {
  const l = linhas.filter(Boolean), casal = ajuste('Nomes do casal');
  MailApp.sendEmail({
    to: para, name: casal || 'Nosso casamento', subject: linha(assunto, 200),
    body: [titulo].concat(l, link ? `${botao}: ${link}` : [], casal || []).join('\n\n'),
    htmlBody: '<div style="background:#f9d3bd;padding:28px 14px;font-family:Arial,sans-serif;color:#12332c"><div style="max-width:520px;margin:auto;background:#fffaf6;padding:30px 26px">'
      + `<h1 style="margin:0 0 18px;font:400 28px/1.2 Georgia,serif;color:#0f3b33">${html(titulo)}</h1>`
      + l.map(t => `<p style="margin:0 0 14px;font-size:16px;line-height:1.55">${html(t).replace(/\n/g, '<br>')}</p>`).join('')
      + (link ? `<p style="margin:24px 0 6px"><a href="${html(link)}" style="display:inline-block;background:#ee6a49;color:#0a2a25;padding:14px 26px;border-radius:3px;font-weight:bold;font-size:16px;text-decoration:none">${html(botao)}</a></p>` : '')
      + (casal ? `<p style="margin:22px 0 0;font:italic 19px Georgia,serif">${html(casal)}</p>` : '') + '</div></div>'
  });
}

function dados(g) {
  return [
    `Celular: ${g[P.telefone]}\nE-mail: ${g[P.email]}`,
    g[P.vai] === 'Sim' && Number(g[P.acomp]) ? `Vem com mais ${g[P.acomp]}${g[P.nomes] ? `: ${g[P.nomes]}` : ''}` : '',
    g[P.recado] ? `Recado: ${g[P.recado]}` : ''
  ];
}

/* ── datas ── */
function marcos() {
  const [a, m, d] = DATA.split('-').map(Number), iso = x => x.toISOString().slice(0, 10);
  return { 2: iso(new Date(Date.UTC(a, m - 1, d - 100))), 3: iso(new Date(Date.UTC(a, m - 2, Math.min(d, new Date(Date.UTC(a, m - 1, 0)).getUTCDate())))) };
}
function etapaDe(dia) { const m = marcos(); return dia >= m[3] ? 3 : dia >= m[2] ? 2 : 1; }
function hoje() { return Utilities.formatDate(new Date(), FUSO, 'yyyy-MM-dd'); }
function faltam() { return Math.round((Date.parse(DATA) - Date.parse(hoje())) / 864e5); }
function br(iso) { return iso.split('-').reverse().join('/'); }

/* ── planilha ── */
function folha(nome) {
  const arquivo = SpreadsheetApp.getActiveSpreadsheet();
  let f = arquivo.getSheetByName(nome);
  if (!f) {
    f = arquivo.insertSheet(nome);
    f.appendRow(ABAS[nome]);
    f.getRange(1, 1, 1, ABAS[nome].length).setFontWeight('bold');
    f.setFrozenRows(1);
  }
  return f;
}
function acha(codigo) {
  if (!codigo || typeof codigo !== 'string') return null;
  const f = folha('Presenças'), t = f.getDataRange().getValues(), i = t.findIndex((g, k) => k > 0 && g[P.codigo] === codigo);
  return i < 0 ? null : { f, n: i + 1, g: t[i] };
}
// Quem diz "Sim" hoje cumpre a etapa de hoje e as anteriores.
function responde(g, d) {
  g[P.vai] = d.vai;
  if (d.vai !== 'Sim') { g[P.acomp] = 0; g[P.nomes] = ''; return; }
  g[P.acomp] = Math.max(0, Math.min(5, Math.floor(Number(d.acompanhantes)) || 0));
  g[P.nomes] = g[P.acomp] ? String(d.nomes || '').slice(0, 600) : '';
  for (let e = 1; e <= etapaDe(hoje()); e++) if (!g[P.feita[e]]) g[P.feita[e]] = new Date();
}
function grava(f, n, g) { f.getRange(n, 1, 1, g.length).setValues([g.map(celula)]); }
function anota(tipo, nome, texto) { folha('Avisos').appendRow([new Date(), tipo, nome, texto].map(celula)); }
function ajuste(nome) {
  const l = folha('Ajustes').getDataRange().getValues().find(x => x[0] === nome);
  return l ? String(l[1]).trim() : '';
}

/* ── miudezas ── */
function convitePara(g) { return `${SITE}confirmar.html#${g[P.codigo]}`; }
function primeiro(g) { return String(g[P.nome]).trim().split(/\s+/)[0]; }
function mais(g) { const n = Number(g[P.acomp]) || 0; return n ? ` com mais ${n} ${n === 1 ? 'pessoa' : 'pessoas'}` : ''; }
function codigoNovo() { return Utilities.getUuid().replace(/-/g, ''); }
function digitos(v) { return String(v).replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, ''); }
function semAcento(v) { return String(v).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
function linha(v, max) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max); }
function html(v) { return String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`); }
function ehData(v) { return Object.prototype.toString.call(v) === '[object Date]'; }
// Impede que um texto enviado pelo site vire fórmula na planilha.
function celula(v) { return typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? "'" + v : v; }
function tenta(fn) { try { fn(); return true; } catch (erro) { console.error(erro); return false; } }

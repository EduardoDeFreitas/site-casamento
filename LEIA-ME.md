# Site do casamento

Para ver no computador, dê dois cliques em `index.html`.

## 1. Preencher os dados

Abra `config.js` no Bloco de Notas e complete entre as aspas: nomes, horário, local, traje e a chave Pix. A lista de presentes e os preços ficam no mesmo arquivo.

Prefira uma **chave Pix aleatória** (o app do banco cria uma). O site é público, e a chave fica visível para quem abrir. Antes de mandar o convite, leia o QR Code com o app do banco e confira se aparece o nome certo.

## 2. Ligar a lista e a caixinha dos noivos

As respostas caem numa planilha Google que só vocês veem. Use a conta Google que vai receber os avisos: os e-mails para os convidados também saem dela.

1. Crie uma planilha em <https://sheets.new>.
2. Abra **Extensões > Apps Script**, apague o que estiver lá e cole o conteúdo de `planilha/Codigo.gs`. Salve.
3. Escolha a função **ligar** na barra de cima, clique em **Executar** e autorize. Chega um e-mail com o link secreto da caixinha.
4. Clique em **Implantar > Nova implantação** e escolha o tipo **App da Web**. Em "Executar como", deixe **Eu**. Em "Quem pode acessar", escolha **Qualquer pessoa**.
5. Clique em **Implantar** e copie o endereço que termina em `/exec`.
6. Cole o endereço em `planilha: ""`, no `config.js`, e envie para o GitHub.

"Qualquer pessoa" só permite enviar respostas. A lista só abre com o link secreto da caixinha.

Na aba **Ajustes** da planilha dá para escrever os nomes do casal (aparecem nos e-mails) e outros e-mails que também recebem os avisos.

### O que acontece sozinho

| Quando | O que sai |
| --- | --- |
| A pessoa confirma no site | E-mail para os noivos com os dados dela, e e-mail de confirmação para ela |
| 19/08/2027, faltando 100 dias | E-mail pedindo a 2ª confirmação |
| 27/10/2027, faltando 1 mês | E-mail pedindo a 3ª confirmação |

O Google permite 100 e-mails por dia em conta comum. Com muitos convidados, os pedidos se dividem em alguns dias.

SMS automático é um serviço pago e não está ligado. Na caixinha, cada convidado tem botões de WhatsApp e SMS que já abrem com a mensagem escrita.

Se o link da caixinha cair em mãos erradas, rode a função **trocarLink**. Se mudar o código depois, use **Implantar > Gerenciar implantações > Editar > Nova versão**, para manter o mesmo endereço.

## 3. Colocar no ar

O site funciona no GitHub Pages, que exige repositório público no plano grátis.

1. No repositório, abra **Settings > Pages**.
2. Em "Source", escolha **Deploy from a branch**. Em "Branch", escolha **main** e **/ (root)**. Salve.
3. Em alguns minutos o site abre em <https://eduardodefreitas.github.io/site-casamento/>.

Quando mudar algo, faça um novo commit e envie: o site se atualiza sozinho.

Se o endereço mudar, troque também a linha `og:image` do `index.html`, que é a foto mostrada no WhatsApp.

## Trocar fotos

Coloque a foto nova em `fotos/` e escreva o nome do arquivo em `ensaio` ou `vida`, no `config.js`.

# Site do casamento

Para ver no computador, dê dois cliques em `index.html`.

## 1. Preencher os dados

Abra `config.js` no Bloco de Notas e complete entre as aspas: nomes, horário, local, traje e a chave Pix. A lista de presentes e os preços ficam no mesmo arquivo.

Prefira uma **chave Pix aleatória** (o app do banco cria uma). O site é público, e a chave fica visível para quem abrir. Antes de mandar o convite, leia o QR Code com o app do banco e confira se aparece o nome certo.

## 2. Ligar a lista de confirmações

As respostas caem numa planilha Google que só vocês veem.

1. Crie uma planilha em <https://sheets.new>.
2. Abra **Extensões > Apps Script**, apague o que estiver lá e cole o conteúdo de `planilha/Codigo.gs`. Salve.
3. Clique em **Implantar > Nova implantação** e escolha o tipo **App da Web**.
4. Em "Executar como", deixe **Eu**. Em "Quem pode acessar", escolha **Qualquer pessoa**.
5. Clique em **Implantar**, autorize e copie o endereço que termina em `/exec`.
6. Cole o endereço em `planilha: ""`, no `config.js`.

"Qualquer pessoa" só permite enviar respostas. Ninguém consegue ler a planilha por esse endereço.

Para testar, confirme sua própria presença no site e veja se a linha aparece na aba "Presenças".

## 3. Colocar no ar

O site funciona no GitHub Pages, que exige repositório público no plano grátis.

1. No repositório, abra **Settings > Pages**.
2. Em "Source", escolha **Deploy from a branch**. Em "Branch", escolha **main** e **/ (root)**. Salve.
3. Em alguns minutos o site abre em <https://eduardodefreitas.github.io/site-casamento/>.

Quando mudar algo, faça um novo commit e envie: o site se atualiza sozinho.

Se o endereço mudar, troque também a linha `og:image` do `index.html`, que é a foto mostrada no WhatsApp.

## Trocar fotos

Coloque a foto nova em `fotos/` e escreva o nome do arquivo em `ensaio` ou `vida`, no `config.js`.

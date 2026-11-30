# Protege+

Protótipo de alta fidelidade para registro e consulta de denúncias de menores
em situação de vulnerabilidade social, conforme os requisitos do PDF do
trabalho de IHC.

## Telas

- `pages/login.html`: login e acesso ao cadastro.
- `pages/cadastro-usuario.html`: RF01, criação de conta com validação.
- `pages/dashboard.html`: visão geral dos registros.
- `pages/cadastro-denuncia.html`: RF02, denúncia identificada/anônima, prioridade,
  data, localização, descrição e evidências.
- `pages/confirmacao.html`: protocolo gerado após o envio (RF10).
- `pages/denuncias.html`: RF03/RF07/RF08/RF09, consulta, filtros, exportação e
  atualização de status para autoridades.

Cada tela possui seu próprio HTML, CSS e JavaScript. `css/common.css` e
`js/firebase.js` contêm apenas recursos compartilhados.

## Firebase / Firestore

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/),
   registre um app Web e habilite o Firestore.
2. Copie a configuração do app para `js/firebase-config.js`.
3. Publique as regras com `firebase deploy --only firestore:rules`.
4. Sirva esta pasta por um servidor local (por exemplo, a extensão Live Server);
   módulos ES do navegador não devem ser abertos diretamente via `file://` em
   produção.

Enquanto `js/firebase-config.js` estiver com os placeholders, o protótipo usa
`localStorage` para demonstração. O login de demonstração é
`admin@protege.org` / `123456`.

As regras fornecidas permitem leitura e escrita ampla somente até
30/12/2026. Elas devem ser substituídas por regras baseadas em autenticação e
papéis antes de disponibilizar o sistema publicamente.


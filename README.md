# Dr. Rafael Guimarães

Site pessoal de Dr. Rafael Guimarães, com as seções aprovadas, layout responsivo e fotografias fornecidas pelo usuário. Os textos em lorem ipsum, os temas e as informações de atendimento ainda precisam de revisão editorial.

## Tecnologias

- Next.js com App Router e exportação estática.
- React e TypeScript.
- CSS Modules, sem biblioteca de componentes ou animações.
- Cormorant Garamond e Plus Jakarta Sans, incluídas pelo `next/font` e servidas pelo próprio site.

## Executar localmente

```powershell
npm install
npm run dev -- --port 3001
```

Acesse `http://127.0.0.1:3001`. A porta 3001 permite manter o projeto Wi-Fi na porta 3000. Para usar outra porta, altere o valor de `--port`.

Para compartilhar o servidor local, execute em outro terminal:

```powershell
devtunnel host -p 3001 --protocol http --allow-anonymous
```

O endereço é exibido pelo Dev Tunnel. Mantenha os dois terminais em execução; `Ctrl+C` encerra o processo no terminal correspondente.

## Verificar e gerar os arquivos

```powershell
npm run typecheck
npm run lint
npm run format:check
npm run build
```

O build gera os arquivos publicáveis em `out/`. Eles podem ser servidos por hospedagem de arquivos estáticos. Não há provedor vinculado nem servidor de aplicação necessário para essa versão. Node é utilizado no desenvolvimento e no build.

## Organização

```text
src/
  app/                  Rotas, layout, metadados e estilos globais
  components/
    site/               Seções da página e navegação
    ui/                 Links de ação e fotografias responsivas
  data/
    site.ts             Conteúdo provisório e configurações de apresentação
```

`src/app/page.tsx` deixa explícita a ordem das seções. Cada seção tem seu próprio componente. Os estilos compartilhados da composição ficam em `Sections.module.css`; cabeçalho e elementos reutilizáveis têm módulos próprios.

Os textos principais e os itens repetidos ficam em `src/data/site.ts`, incluindo caminhos das fotos e canais de contato. Os arquivos WebP ficam em `public/images/`. As variáveis de cor, tipografia e largura ficam em `src/app/globals.css`.

## Convenções de código

- Dois espaços de indentação, UTF-8 e LF.
- Prettier configura a formatação; `npm run format` aplica o padrão.
- Nomes de componentes explícitos e componentes de servidor por padrão.
- JavaScript no cliente para o menu mobile, entrada das seções e animação do FAQ, respeitando movimento reduzido.
- FAQ utiliza `details` e `summary` nativos e mantém abertura sem JavaScript.

## Estado da demonstração

- Botões de agendamento abrem o WhatsApp em nova aba com uma mensagem de interesse. Não confirmam consulta.
- Por autorização do usuário, o WhatsApp usa o número ilustrativo `5500000000000`; Instagram e LinkedIn apontam para as páginas iniciais das plataformas.
- Substituir `site.contact.whatsappNumber` e `site.contact.socialLinks` em `src/data/site.ts` pelos canais oficiais. A mensagem fica em `site.contact.whatsappMessage`; todos os botões e links reutilizam esses dados.
- Não existe envio de formulário nem integração de agenda.
- Credenciais e especialidade não foram inventadas.
- Não há cookies de analytics nem scripts de publicidade adicionados pelo projeto.
- A meta robots contém `noindex, nofollow`; a prévia não deve ser indexada.
- Não há domínio, canonical de produção ou sitemap fictício.
- A abertura usa o retrato de jaleco e a seção Sobre usa o retrato de terno fornecidos pelo usuário. As imagens são locais, em WebP com larguras de 480, 800 e 1200 px, selecionadas por `picture`/`srcset`, sem depender do otimizador de imagens no servidor. A foto principal tem carregamento prioritário e a segunda usa carregamento diferido.

## Antes da publicação definitiva

1. Confirmar nome completo, CRM/UF, qualificação e demais dados profissionais.
2. Revisar os temas de atendimento e substituir todos os textos provisórios.
3. Revisar o enquadramento das fotos e confirmar os direitos de uso.
4. Definir canal de contato e operação do atendimento.
5. Completar a página de privacidade conforme os serviços escolhidos.
6. Definir domínio e configurar canonical, URLs sociais e sitemap.
7. Liberar indexação conscientemente em `src/app/layout.tsx`.
8. Revisar a página no celular e executar as verificações do projeto.

## Git

Repositório local na branch `main`, sem remoto. Commits locais autorizados pelo usuário, organizados por configuração, implementação e documentação. Nenhuma publicação foi realizada.

As regras de produto e design estão em [AGENTS.md](AGENTS.md).

## Tipografia

As fontes são configuradas em `src/app/layout.tsx`. O Next.js obtém Cormorant Garamond e Plus Jakarta Sans durante o build e as inclui nos arquivos publicados; o navegador não precisa acessar o Google Fonts. Desenvolvimento e build precisam de acesso ao provedor para a obtenção inicial da fonte.

A escala é centralizada em `src/app/globals.css`, incluindo pesos, entrelinhas e espaçamento entre letras. Títulos de h1 a h6 e controles têm estilos explícitos. Os módulos CSS referenciam esses tokens para preservar a hierarquia entre seções e páginas.

| Uso                    | Desktop  | Celular  |
| ---------------------- | -------- | -------- |
| Título principal       | 52–56 px | 34–38 px |
| Título de seção        | 36–40 px | 28–30 px |
| Subtítulo              | 22 px    | 20 px    |
| Texto de apoio         | 18 px    | 17 px    |
| Parágrafo              | 17 px    | 16 px    |
| Botões e navegação     | 16 px    | 16 px    |
| Informações auxiliares | 14 px    | 14 px    |

Os valores são definidos em rem e variam com a preferência de tamanho de fonte do usuário. O breakpoint de tipografia mobile é 48 rem.

## Identidade visual aprovada

- Nome de apresentação: **Dr. Rafael Guimarães**, sempre completo.
- Azul-marinho profundo: `#071632`, para textos e ações.
- Creme: `#F4F0E8`, como fundo principal.
- Dourado queimado: `#C89532`, em pequenos detalhes; evitar texto dourado sobre creme.
- Cormorant Garamond 600 para títulos e 500 para frases de impacto.
- Plus Jakarta Sans 600 para subtítulos, 400 para texto informativo, 500 para controles e CRM/rodapé e 700 para destaques.
- Minimalismo obrigatório: superfícies sólidas, controles arredondados e ausência de efeitos de vidro ou gradientes.

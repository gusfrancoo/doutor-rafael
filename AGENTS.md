# Regras para o site pessoal do médico

Data: 7 de dezembro de 2026.

Este arquivo reúne as regras de conteúdo, estrutura, design e implementação para a construção do site. A composição local foi criada em Next.js, com conteúdo provisório e fotografias fornecidas pelo usuário.

## 1. Objetivo e contexto confirmado

- Construir um site de apresentação pessoal de um médico recém-formado, com interesse em atuar em nutrologia.
- Transmitir confiança, cuidado, clareza e uma identidade premium com visual clean.
- Facilitar o contato e, quando houver atendimento organizado, o agendamento.
- O médico ainda não tem clínica própria e já trabalhou no Núcleo Maia.
- Nome de apresentação confirmado: Dr. Rafael Guimarães. Sempre usar o nome completo, inclusive em metadados, descrições acessíveis e placeholders. Não estão confirmados: CRM/UF, RQE, formação complementar, função e período no Núcleo Maia, cidade, público prioritário, serviços, modalidades, local, agenda e contato.
- Não inferir a existência ou ausência de RQE apenas pelo fato de ele ser recém-formado.
- O escopo inicial é um site institucional pessoal. Agenda própria, login, pagamentos, prontuário e área do paciente dependem de pedidos posteriores.

## 2. Decisões aprovadas e propostas pendentes

### Decisões da conversa

- Usar o Núcleo Maia como principal referência de sequência narrativa e organização do conteúdo.
- Adaptar a estrutura à marca pessoal e ao estágio profissional real do médico.
- Colocar Sobre o médico imediatamente após a abertura.
- Priorizar apresentação, confiança, explicação do atendimento, dúvidas e contato.
- Manter a primeira versão enxuta e preparada para SEO.
- Stack escolhida: Next.js + React + TypeScript + CSS Modules, com geração estática.
- Nesta composição inicial, o usuário autorizou lorem ipsum, espaços para fotos e dados a informar. A exigência de conteúdo definitivo aplica-se à publicação de produção.
- Criar Git local; remoto será vinculado pelo usuário. Commits locais autorizados pelo usuário em 8 de dezembro de 2026. Não publicar nem enviar commits para um remoto sem solicitação.
- Priorizar aparência profissional e premium, com cores suaves e acabamento sóbrio.
- Minimalismo inegociável: não acrescentar ornamentos, efeitos de vidro, gradientes ou novos painéis decorativos.
- Paleta aprovada: azul-marinho profundo #071632, creme #F4F0E8 e dourado queimado #C89532.
- Tipografia aprovada: Cormorant Garamond nos títulos e frases de impacto; Plus Jakarta Sans nos demais textos e controles. Ambas servidas pelo próprio projeto.
- Usar a geometria dos controles e barras da Apple como referência: formas arredondadas, proporções equilibradas e estados discretos, com superfícies sólidas, sem Liquid Glass.
- Evitar aparência genérica de interfaces geradas por IA, conforme os critérios concretos da seção 6.
- Produzir uma identidade própria; a referência não autoriza copiar marca, textos, imagens, métodos ou resultados de outro profissional.

### Propostas ainda não aprovadas

- Hospedagem ainda não escolhida. Netlify foi uma sugestão de provedor, não uma dependência da arquitetura.
- Logotipo definitivo e textos finais. As fotos fornecidas pelo usuário foram aprovadas para a abertura (jaleco) e a seção Sobre (terno).

Não apresentar uma proposta como decisão já tomada. Uma escolha posterior do usuário atualiza a proposta correspondente.

## 3. Evidência e significado de funcionar

A estrutura é fundamentada em padrões observados em sites publicados e nas necessidades deste médico. Não existe medição de conversão dos concorrentes que prove que uma ordem de seções é a melhor para todo o nicho.

- Padrão observado: apresentação profissional, credenciais, descrição do atendimento e chamadas de contato aparecem repetidamente nas referências.
- Decisão do projeto: antecipar a biografia para dar visibilidade ao profissional que prestará o atendimento.
- Hipótese a avaliar: essa clareza contribuirá para contatos mais informados e confiança inicial.
- Não escrever que uma cor, layout, tecnologia ou método garante pacientes, posicionamento no Google ou resultados clínicos.
- A pesquisa inicial não incluiu auditoria visual em celular, desempenho, acessibilidade ou conclusão de reservas dos concorrentes.
- Ao avaliar o site, acompanhar visibilidade em busca, contatos recebidos e agendamentos efetivos separadamente. Clique no WhatsApp não equivale a consulta marcada.

## 4. Ordem obrigatória da página inicial

Preservar a seguinte sequência durante a construção, salvo mudança pedida pelo usuário:

1. Abertura com o médico.
2. Sobre o médico.
3. Como posso ajudar.
4. Como funciona a consulta.
5. Informações do atendimento.
6. Perguntas frequentes.
7. Contato final e rodapé.

Esta ordem substitui propostas anteriores que colocavam a biografia depois de necessidades e processo. Confiança começa na abertura; a segunda seção aprofunda a trajetória sem repetir o mesmo texto.

### 4.1 Abertura com o médico

Objetivo: explicar rapidamente quem atende, qual é a proposta e qual o próximo passo.

- Nome, identificação profissional real, proposta curta, retrato e ação principal.
- Uma frase de destaque e um parágrafo breve de apoio.
- No máximo uma ação principal e uma secundária.
- Ação secundária pode levar à explicação da consulta.
- No computador, considerar composição entre texto e retrato. No celular, manter mensagem e ação facilmente encontráveis.
- Não transformar o topo em currículo extenso ou catálogo de tratamentos.
- Exemplo de direção editorial, ainda sujeito à atuação confirmada: cuidado médico que considera saúde, rotina e objetivos.

### 4.2 Sobre o médico

Objetivo: apresentar a pessoa, a formação e a maneira de trabalhar.

- Fotografia, biografia curta, formação e registros confirmados.
- Explicar a abordagem com linguagem humana e concreta.
- A experiência no Núcleo Maia pode ser mencionada com função, período e atividades reais.
- Não sugerir vínculo atual, endosso, equipe compartilhada ou especialização não confirmados.
- Uso do logotipo e de fotos do Núcleo Maia exige material com permissão adequada; a menção textual à trajetória deve ser precisa.
- Não criar números de pacientes, anos de experiência ou títulos para preencher o layout.

### 4.3 Como posso ajudar

Objetivo: permitir ao visitante reconhecer se o atendimento se relaciona à sua necessidade.

- Trabalhar inicialmente com três ou quatro temas claros, após confirmar escopo de atuação.
- Cada tema recebe título compreensível e explicação curta.
- Peso, composição corporal, hábitos e acompanhamento são temas candidatos, não serviços já aprovados.
- Evitar longas listas de doenças, promessas de transformação e associação automática entre sintomas e diagnósticos.
- Não estruturar a oferta ao redor de medicamentos, implantes, soroterapia ou exames apenas porque aparecem na referência.

### 4.4 Como funciona a consulta

Objetivo: reduzir incerteza sobre a experiência de atendimento.

- Explicar primeiro contato, consulta inicial, próximos passos e acompanhamento.
- Confirmar o processo com o médico antes da redação definitiva.
- Duração, exames, retorno incluído e suporte por mensagem dependem de confirmação.
- Não inventar um protocolo proprietário nem importar o método da clínica de referência.

### 4.5 Informações do atendimento

Objetivo: responder às questões práticas.

- Publicar modalidade, cidade, local, disponibilidade e condições quando reais.
- Endereço e mapa só entram quando houver um local definido de atendimento.
- Ausência de clínica própria não impede informar outro local real onde o médico atenda, se isso for confirmado.
- Não mostrar fotos de consultório como se fossem do médico quando o espaço não existe ou não é usado por ele.
- Se ainda não houver operação de atendimento, adaptar para informações sobre o início e o canal de contato.

### 4.6 Perguntas frequentes

- Começar com cinco ou seis perguntas práticas.
- Cobrir primeira consulta, agendamento, modalidade, local, exames e acompanhamento conforme dados disponíveis.
- Usar respostas curtas, específicas e coerentes com as demais seções.
- Não responder dúvidas clínicas individuais nem garantir prazos de resultado.
- Usar FAQ por sua utilidade para o visitante; não prometer destaque especial no Google.

### 4.7 Contato final e rodapé

- Repetir a ação principal com uma mensagem curta e clara.
- Incluir identificação profissional, contato, redes profissionais e privacidade.
- Exibir apenas canais confirmados e funcionais.
- Não prometer resposta imediata se não houver estrutura para isso.

## 5. Navegação e ações

- Menu proposto: Sobre o médico, Atendimento, Dúvidas e Contato.
- Na versão de página única, usar âncoras reais e rolagem que respeite redução de movimento.
- Uma única finalidade principal de contato em toda a página.
- Com agenda disponível: Agendar consulta.
- Sem agenda, mas com canal operacional: Entrar em contato ou Conhecer o atendimento.
- Com coleta de interesse para abertura: Receber aviso sobre o início dos atendimentos, deixando a finalidade explícita.
- Nunca apresentar lista de espera como confirmação de consulta.
- Evitar botões concorrentes, pop-ups de saída, contagem regressiva e escassez artificial.

## 6. Convenções visuais

### Direção

- Marca pessoal contemporânea, serena, acolhedora e profissional.
- Premium pelo acabamento: alinhamento, fotografia, consistência, leitura e clareza.
- Base creme #F4F0E8, azul-marinho #071632 para textos e ações, dourado queimado #C89532 em pequenos detalhes. Superfícies e divisórias podem usar neutros derivados do creme.
- Cores suaves e pouco saturadas. Evitar grandes áreas de cor intensa e contrastes cromáticos chamativos; manter contraste suficiente para leitura e ações.
- A aparência profissional tem prioridade sobre efeitos decorativos.
- Na amostra pesquisada apareceram azul, malva, ameixa, vinho, verde profundo e terracota; não há comprovação de uma cor vencedora.
- Dourado é um acento da identidade aprovada. Não usá-lo em parágrafos ou textos pequenos sobre creme: a combinação não oferece contraste suficiente. Priorizar o azul-marinho para leitura.
- Não assumir automaticamente que a paleta do Núcleo Maia foi aprovada.

### Tipografia e layout

- Cormorant Garamond 600 nos títulos principais e de seção. Nas frases de impacto da abertura e do contato, usar Cormorant Garamond 500.
- Plus Jakarta Sans 600 nos subtítulos (h3 a h6), 400 nos textos informativos, 500 nos controles e no CRM/rodapé, 700 nos destaques semânticos.
- Apresentar o nome completo Dr. Rafael Guimarães no cabeçalho, rodapé, biografia, metadados e referências à pessoa. Não abreviar para Dr. Rafael.
- Carregar com `next/font/google` no layout raiz; os arquivos são obtidos durante o build e servidos pelo site, sem chamada do navegador ao Google Fonts.
- Centralizar tamanhos, pesos, entrelinhas e espaçamento de letras em variáveis de `src/app/globals.css`.
- Definir o estilo de h1 a h6 e herança dos controles explicitamente; não depender do estilo padrão do navegador.
- Título principal: 52–56 px em desktop e 34–38 px no celular. Títulos de seção: 36–40 px e 28–30 px, respectivamente.
- Subtítulos: 22 px em desktop e 20 px no celular. Texto de apoio: 18 px e 17 px, respectivamente.
- Texto corrido: 17 px em desktop e 16 px no celular, com entrelinha 1,7.
- Botões e navegação: 16 px; credenciais, legendas e informações auxiliares: 14 px.
- Usar rem e clamp para preservar escalabilidade. Nos títulos serifados, espaçamento discreto de -0,01 em; evitar compressão de letras.
- Usar escala consistente de espaçamentos e largura máxima de conteúdo.
- Cartões apenas para organizar informação; evitar transformar toda a página em caixas repetidas.
- Bordas, sombras e movimentos discretos.
- Evitar texto fino sobre fotografia, contraste baixo, vídeos pesados na abertura e carrosséis automáticos como acesso principal a conteúdo.

### Botões e barras inspirados na Apple

- Usar como referência a geometria, as proporções, os espaçamentos e a discrição dos controles Apple, preservando a identidade do médico.
- Botões com cantos bem arredondados; formato de cápsula quando adequado à função e ao comprimento do rótulo.
- Navegação e eventuais toolbars com contorno arredondado, superfície sólida e organização enxuta.
- Não criar toolbars que não tenham função no site de apresentação.
- Sem Liquid Glass: não usar transparência de vidro, backdrop-filter, blur, refração, brilho especular ou sobreposição translúcida.
- Usar preenchimentos suaves, bordas sutis e sombras mínimas somente quando ajudarem a distinguir superfícies.
- Ação principal deve ser identificável pelo contraste e pela hierarquia, sem tamanho exagerado ou saturação excessiva.
- Hover, foco e estado pressionado discretos, perceptíveis e acessíveis.
- Aplicar arredondamento às superfícies pertinentes; não envolver cada seção em um painel ou cápsula. As seções devem preservar respiro e continuidade editorial.

### Critérios para evitar aparência genérica de IA

- Não usar gradientes decorativos, cores neon, glow, manchas coloridas ao fundo ou ornamentos abstratos sem função.
- Evitar grades de cartões iguais em todas as seções, excesso de badges e ícones decorativos repetidos.
- Evitar títulos gigantes com palavras coloridas isoladas e excesso de fontes ou pesos.
- Não acrescentar métricas fictícias, selos inventados, listas artificiais de diferenciais ou frases vazias para preencher composição.
- Não tratar glassmorphism, animações de entrada ou elementos flutuantes como sinais automáticos de premium.
- Diferenciar o site pela fotografia real, composição, conteúdo específico e cuidado tipográfico.
- Na revisão visual, avaliar sobriedade, coerência de espaçamento, qualidade das fotos, leitura e hierarquia; não apenas presença de efeitos.

### Fotos e identidade

- Priorizar retrato real do médico, boa luz e tratamento consistente.
- Ícones da mesma família e com função de orientação.
- Não usar imagem gerada ou de banco para simular o médico, sua equipe ou sua clínica.
- Material ilustrativo deve ser reconhecível como tal e ter uso permitido.
- Não copiar textos ou imagens de pacientes das referências.

## 7. O que favorecer e o que evitar

As diretrizes abaixo são recomendações de projeto; não são resultados de testes A/B do nicho.

| Favorecer                                 | Evitar                                                    |
| ----------------------------------------- | --------------------------------------------------------- |
| Identificação profissional desde o início | Visitante sem saber quem atende                           |
| Biografia breve na segunda seção          | Currículo extenso antes de explicar a proposta            |
| Explicação concreta da consulta           | Frases genéricas de excelência sem conteúdo               |
| Poucas frentes de cuidado pertinentes     | Catálogo de serviços ainda inexistentes                   |
| Ação principal coerente com a operação    | Vários botões com destinos ambíguos                       |
| Fotos e trajetória reais                  | Clínica fictícia, equipe inventada ou experiência inflada |
| Linguagem respeitosa                      | Medo, vergonha corporal e promessa de resultado           |
| Credenciais e conteúdo verificáveis       | Superlativos e títulos sem comprovação                    |
| Conteúdo pronto para ler no celular       | Texto minúsculo, sobreposições e animações impeditivas    |

## 8. Conteúdo, credenciais e publicidade

- Redigir em português do Brasil, com frases diretas e termos compreensíveis.
- Falar de avaliação, decisão individualizada e próximos passos.
- Confirmar CRM e eventual RQE antes de definir títulos, domínio, metadados e identificação de especialidade.
- A especialidade anunciada deve seguir a situação registrada e as regras do CFM. Não basta omitir o título no rodapé se o restante do site comunica qualificação inexistente.
- Não apresentar pós-graduação como equivalente automático a RQE.
- Evitar expressões como resultado definitivo, emagrecimento garantido e 100% de satisfação.
- Depoimentos são opcionais e só entram quando legítimos, adequados e com uso permitido; não importar avaliações da clínica para o médico.
- Não anunciar retorno, convênio, suporte ou teleconsulta sem confirmação.
- A validação editorial do médico é necessária antes de publicar conteúdo sobre saúde.

## 9. Responsividade e acessibilidade

- Projetar primeiro a leitura no celular e adaptar ao computador.
- Manter nome, proposta e contato claros no início.
- Usar HTML semântico, ordem lógica de headings, links descritivos e foco de teclado visível.
- Adotar contraste mínimo de 4,5:1 em texto normal e 3:1 em texto grande; validar sobre o fundo real.
- Fornecer texto alternativo útil para imagens informativas e alt vazio para imagens decorativas.
- Perguntas podem usar details/summary nativos, com estado e interação acessíveis.
- Menu deve permitir abertura, fechamento e navegação por teclado.
- Evitar barra persistente e botão flutuante que cubram conteúdo ou privacidade.
- Respeitar prefers-reduced-motion.
- Verificar reflow, zoom e ausência de rolagem horizontal indevida.

## 10. SEO e desempenho

- Conteúdo principal disponível no HTML gerado, com links rastreáveis.
- Uma página inicial com as seções aprovadas e página de privacidade.
- Páginas de serviços e artigos só entram quando tiverem conteúdo útil próprio; não criar URLs vazias para ampliar sitemap.
- Title, description, canonical e compartilhamento social coerentes por página.
- Organizar um H1 principal e subtítulos claros, sem repetir palavras-chave artificialmente.
- Configurar sitemap e robots para o domínio final; manter preview e demonstração fora do índice.
- Não tratar robots.txt como proteção de dados privados.
- Dados estruturados devem refletir conteúdo, credenciais e entidade reais; não marcar clínica inexistente nem inventar avaliações.
- Só avaliar presença local quando existirem dados reais e operação elegível. Não fabricar endereço ou páginas por cidades onde não atende.
- Otimizar imagens, declarar dimensões, servir tamanhos adequados e evitar lazy loading da imagem principal da abertura.
- Carregar imagens abaixo da dobra de forma diferida quando apropriado.
- Limitar fontes, dependências e scripts de terceiros.
- Metas para visitas reais no percentil 75: LCP até 2,5 s, INP até 200 ms e CLS até 0,1.
- Resultado de laboratório não substitui dados reais; site novo pode ainda não ter amostra de campo.
- Boa tecnologia facilita a implementação, mas não garante indexação, posição ou aquisição de pacientes.

## 11. Contato e privacidade

- Preferir inicialmente um link direto para canal confirmado de contato, se suficiente para a operação.
- Não criar formulário sem definir destino, tratamento de erros e responsável pelo recebimento.
- Formulário inicial deve solicitar apenas o necessário; evitar exames, relatos clínicos e medidas corporais.
- Informar finalidade e tratamento dos dados; definir retenção e acesso conforme o fluxo implementado.
- Não enviar mensagens, nomes, sintomas ou dados clínicos para ferramentas de analytics.
- Não colocar tokens ou credenciais em código entregue ao navegador.
- Cookies e rastreadores dependem das finalidades e bases legais aplicáveis. Consentimento, quando adotado, deve permitir escolha efetiva e ser respeitado.
- Não adicionar banner de cookies meramente decorativo nem instalar rastreadores sem necessidade definida.

## 12. Tecnologia e organização do projeto

Stack definida: Next.js + React + TypeScript + CSS Modules. Hospedagem não definida.

- App Router, componentes de servidor por padrão e componentes de cliente apenas para interação necessária.
- Exportação estática com `output: "export"`, gerando HTML, CSS e JavaScript em `out/`.
- Sem backend, banco, login ou CMS nesta versão.
- Conteúdo principal no HTML gerado, sem dependência de fetch no navegador.
- Conteúdo repetido centralizado em `src/data/site.ts`.
- Uma seção por componente; ordem explícita em `src/app/page.tsx`.
- Cores e tipografia em variáveis de `src/app/globals.css`.
- Dois espaços de indentação, UTF-8 e formatação com Prettier.
- Não adicionar bibliotecas de UI, animações ou estado global para resolver interações simples.
- `details` e `summary` para FAQ; menu mobile com teclado e Escape.
- Cormorant Garamond e Plus Jakarta Sans são incluídas no build pelo Next.js e servidas pelo próprio site. Não adicionar CSS de fontes hospedado externamente nem imagens externas necessárias à composição.
- A prévia deve manter meta `noindex, nofollow` enquanto houver conteúdo demonstrativo.
- Não configurar domínio, canonical, sitemap ou dados estruturados com dados fictícios.
- Quando chegarem as fotos, definir otimização compatível com exportação estática; o otimizador padrão de imagens do Next exige uma estratégia diferente.

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    robots.ts
    privacidade/
      page.tsx
  components/
    site/
    ui/
  data/
    site.ts
```

Validar com `npm run typecheck`, `npm run lint`, `npm run format:check` e `npm run build`. O projeto não tem remoto nem compromisso com um provedor. A aparência premium depende da composição e do acabamento, não do framework.

## 13. Critérios de conclusão da primeira versão

- Ordem aprovada preservada, com Sobre o médico em segundo lugar.
- Nome, registros, trajetória, imagens e canais reais revisados.
- Nenhum conteúdo inventado ou placeholder visível na publicação final.
- Blocos sem dados omitidos ou adaptados ao estágio real do atendimento.
- Identidade consistente e leitura confortável no celular e computador.
- Menu, âncoras, FAQ e links de contato funcionando.
- Contato final com destino e finalidade explícitos.
- Teclado, foco, contraste e reflow verificados.
- Metadados, sitemap, canonical, privacidade e indexação conferidos.
- Build e checagens estáticas apropriadas passando, sem recursos ausentes.
- Inspeção visual responsiva feita no ambiente de desenvolvimento e conteúdo revisado pelo médico antes da publicação.
- Medição de desempenho registrada com suas condições, sem alegar aprovação de dados de campo inexistentes.

## 14. Fontes e referências

Consultadas nesta conversa em 7 de dezembro de 2026. Atualizar documentação técnica ao iniciar a implementação.

- [Núcleo Maia — referência principal de estrutura](https://nucleomaia.com.br/).
- [Relatório local de referências do nicho](docs/referencias-nicho.html). Pesquisa de contexto; a ordem atual deste arquivo prevalece sobre a proposta antiga do relatório.
- [Dr. Renato Susin — jornada da consulta e conteúdo](https://www.renatosusin.com.br/).
- [Dra. Karla Camargo — apresentação pessoal](https://drakarlacamargo.com.br/).
- [Clínica Baldacini — referência editorial](https://clinicabaldacini.com.br/).
- [CFM — identificação obrigatória](https://publicidademedica.cfm.org.br/manual/resolucao-comentada/capitulo-2/).
- [CFM — qualificação e publicidade](https://publicidademedica.cfm.org.br/resolucao/o-que-muda/).
- [Google — fundamentos de SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).
- [Google — conteúdo útil e confiável](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).
- [Core Web Vitals — metas de experiência](https://web.dev/articles/defining-core-web-vitals-thresholds).
- [WCAG — contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- [ANPD — cookies e proteção de dados](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf).
- [Next.js — opções de publicação](https://nextjs.org/docs/app/getting-started/deploying).
- [WordPress — editor de blocos](https://wordpress.org/documentation/article/wordpress-block-editor/).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

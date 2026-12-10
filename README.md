# Azrael Home Lab — Cyber Range educativo

Aplicação estática em português para aprender segurança ofensiva e defensiva em um ambiente didático. O laboratório roda inteiramente no navegador e não precisa de dependências nem backend. Inclui perfil personalizável, caderno por tópicos, flashcards, ofensiva diária fictícia às 00:30 (São Paulo), recompensas locais, tema persistente, central de ajuda, controles para toque, histórico/autocompletar simulado e cache offline como PWA. Os guias extensos de ferramentas são carregados sob demanda.

## Executar

Para uso rápido, abra `index.html` diretamente em um navegador moderno. Para ativar o modo instalável e o cache offline, sirva a pasta por HTTP local (service workers não funcionam em `file://`): por exemplo, execute `python3 -m http.server 8000 --bind 127.0.0.1` nesta pasta e acesse `http://localhost:8000`. Não há etapa de build nem chamadas para serviços externos. Na primeira visita via localhost, o app armazena os arquivos estáticos. Aguarde o indicador **CACHE PRONTO** antes de desconectar; se aparecer **CACHE PENDENTE**, recarregue com conexão local disponível.

## Usar o laboratório

1. Abra **Laboratórios** e selecione uma missão guiada.
2. No **Simulador de alvos**, leia o objetivo e marque **Confirmo escopo**. A autorização só vale para a simulação local e é revogada ao reiniciar o ambiente.
3. Use `help` no terminal para ver a lista fechada de comandos. Para completar uma missão: reconhecimento usa `scan`; falha web usa `inspect` seguido de `exploit-sim`; autenticação usa `auth-sim`; impacto usa `impact-sim`. `targets` mostra o inventário.
4. Consulte **Topologia** para ver os nós fictícios e **Análise defensiva** para investigar os eventos gerados. Volte ao simulador para registrar a conclusão da missão.
5. Peça uma dica no cartão da missão (custa 10 XP), conclua o objetivo e acompanhe pontuação e progresso no painel.
6. Em **Caderno**, crie tópicos para organizar notas e flashcards para revisão; clique em cada cartão para virar e marque quando aprendeu. Em **Meu perfil**, personalize tema, foto, banner e escolha entre molduras neon, HUD, glitch e 37 molduras ilustradas. Imagens e textos permanecem no navegador; JPG/PNG/WebP são reduzidos, GIFs animados têm limite de 300 KB.
7. Use o botão ↻ no perfil para zerar o progresso, autorização, pontuação e eventos desta sessão; perfil, itens virtuais, medalhas e molduras ganhas são preservados.
8. Use **Tema claro/escuro** no cabeçalho; a preferência é salva neste navegador e, antes de uma escolha manual, segue o tema do sistema. **Ajuda** abre a busca, glossário e FAQ contextual.
9. Abra **Ofensiva diária** ou clique no alvo ativo do painel. O alvo muda às 00:30 no horário de São Paulo; confirme o escopo local, leia as saídas simuladas e envie as flags. Cada tarefa concede XP e um item virtual; concluir o alvo concede medalha, cargo por XP e moldura de perfil. Os alvos (incluindo CPF e senha), domínios `.invalid` e flags são dados inventados e nunca acionam ferramentas reais.
10. No terminal, os botões Tab, Ctrl, setas, `/` e `|` auxiliam no celular. Setas percorrem o histórico de comandos e Tab completa somente entradas da lista permitida.

A rotação usa o relógio local do navegador e os prêmios ficam no `localStorage`: não há conta, servidor ou sincronização. Assim, são itens cosméticos do site, não brindes físicos resgatáveis; alterar o relógio do aparelho pode mudar o dia de rotação.

## Ferramentas e OSINT

Abra **Ferramentas & OSINT** para estudar WHOIS, Nmap, Sherlock, dig, OWASP ZAP, Wireshark, Burp Suite Community, Semgrep Community, Gitleaks, Trivy, OWASP Threat Dragon e OWASP Juice Shop. Cada cartão traz propósito, custo/edição, tutorial, limites e link oficial; o botão mostra uma saída inventada localmente. A página não instala nem executa ferramentas e não envia consultas a domínios, redes, plataformas ou pessoas.

Os tutoriais de ferramentas externas pressupõem arquivos próprios ou laboratório autorizado. Alguns comandos usam rede para baixar regras, bases de avisos ou imagens oficiais; o texto de cada guia explica esse ponto. O Juice Shop é o único alvo vulnerável listado e a instrução de exemplo o publica apenas em `127.0.0.1`; nunca altere esse bind para uma interface pública.

O roteiro de OSINT apresenta quatro etapas: definir pergunta e autorização, minimizar dados, corroborar fontes e proteger/descartar registros. Nos exemplos, use apenas nomes e domínios reservados fictícios. Sherlock é discutido como ferramenta de busca por identificadores, com ênfase em consentimento e falsos positivos; a tela não pesquisa usuários.

As páginas de missão explicam o conceito estudado e a evidência necessária. O simulador descreve portas e nós; a topologia explica cada componente; a análise defensiva inclui um roteiro de triagem e o caderno sugere uma estrutura para separar contexto, observação, hipótese e defesa.

## Ofensiva diária e recompensas

A missão troca às 00:30 em `America/Sao_Paulo` usando a data do navegador. Inclui apenas um IP de documentação (`192.0.2.0/24`), um CPF sintético inválido, uma senha claramente fictícia, domínios reservados (`.test`/`.invalid`) e logs fabricados. O alvo abre um site desenhado dentro da aplicação; nenhuma URL externa é aberta. Cada flag é verificada localmente e concede 25 XP e um item virtual; concluir as duas tarefas concede medalha, 50 XP extra e uma moldura cosmética. Cargos são calculados pela pontuação.

Como a aplicação não possui backend, progresso e recompensas existem somente no navegador e podem ser alterados pelo usuário. Não há resgate de brindes físicos nem sincronização de cargos entre contas. As cópias das ferramentas, flags e resultados permanecem fixtures; nenhuma ferramenta executa comandos ou consulta redes.

## Limites de segurança

O terminal não é um shell: interpreta apenas comandos conhecidos por código JavaScript local. Os alvos são inventário estático fictício. Não há chamadas de rede, descoberta de hosts, execução de comandos do sistema ou interação com serviços reais. Exploração, tentativas de credenciais, indisponibilidade e comportamento de malware são exclusivamente eventos inventados para análise defensiva. O controle de escopo é uma barreira educativa da interface, não uma autorização para testar outros sistemas.

## Arquivos

- `index.html` — estrutura da aplicação
- `styles.css` — visual responsivo grafite e bordô
- `app.js` — navegação, estado local, perfil, caderno, ofensiva diária e missões simuladas
- `tool-guides.js` — tutoriais carregados somente ao abrir Ferramentas & OSINT
- `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png` — instalação e cache offline do app shell

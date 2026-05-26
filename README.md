# 🚀 Starlight Mission Control - Sistema Inteligente de Monitoramento

Bem-vindo ao **Starlight Mission Control**, um dashboard de monitoramento interativo, inteligente e altamente visual desenvolvido para operações experimentais em missões espaciais.

![Status](https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge)
![Tech](https://img.shields.io/badge/Tech-Vanilla_JS_%7C_CSS3_%7C_HTML5-blue?style=for-the-badge)

---

## 🎯 Sobre o Projeto

Este projeto foi desenvolvido como resposta ao desafio de construir uma solução inteligente capaz de:
- Receber e monitorar dados dinâmicos de uma missão espacial (Energia, Temperatura, Comunicação, etc).
- Fornecer **Geração de Alertas** automáticos e visuais.
- Tomar **Decisões Autônomas** baseadas nos parâmetros de risco (Inteligência Artificial).
- Organizar e apresentar os dados com clareza máxima e impacto visual profundo.

## ✨ Principais Funcionalidades

- **Monitoramento em Tempo Real:** Gráficos e indicadores circulares em CSS puro que reagem dinamicamente à mudança de variáveis.
- **Inteligência Artificial Preditiva (Inovação):** A IA não atua apenas quando algo quebra. O sistema calcula a taxa de variação (delta) da temperatura e prevê falhas com antecedência, executando ações preventivas antes do estado crítico.
- **Protocolo de Auto-Reparo:** Uma feature de IA autônoma que, quando acionada, analisa as falhas em andamento e executa protocolos de restauração cronometrados.
- **Índice de Saúde Global:** Uma métrica central (0-100%) que resume o "estado da arte" da missão em um único número de fácil leitura.
- **Exportação de Relatórios:** Possibilidade de extrair todo o log de decisões da IA e eventos em um arquivo `.txt` com apenas um clique.

---

## 💻 Arquitetura e Tecnologias Escolhidas

Para este projeto, optamos por **não utilizar frameworks pesados** (como React, Angular ou Vue). A stack escolhida foi:

- **HTML5 Semântico:** Garantindo estrutura limpa e SEO/Acessibilidade.
- **Vanilla CSS3 (Puro):** Foco em variáveis, CSS Grid, Flexbox e animações `@keyframes` de alta performance. 
- **Vanilla JavaScript (ES6+):** Utilizando Orientação a Objetos (Classes).

### Por que essa escolha?
1. **Performance e Controle Total:** Um painel de missão espacial exige animações de "pulsação", alertas visuais (efeito *Glassmorphism*) e manipulação intensa do DOM. O CSS puro garante 60FPS constantes sem overhead.
2. **Organização Técnica:** Construímos a lógica baseada em *Object-Oriented Programming (OOP)*. Com as classes `MissionState`, `DashboardUI`, `AIDecisionEngine` e `MissionSimulator`, separamos perfeitamente "Estado", "Interface" e "Lógica de Decisão", evidenciando excelentes práticas de Engenharia de Software.
3. **Usabilidade Universal:** Como não dependemos de ecossistemas externos, a aplicação é universalmente distribuível e roda offline. Adicionamos atributos ARIA (`aria-labels`, `aria-live`) nativamente para suporte integral a Leitores de Tela.

---

## ⚙️ Como Rodar o Projeto

A grande vantagem da nossa arquitetura é a **Fricção Zero**. Não há processos de *build*, compilações, nem `npm install`.

**Passo a passo:**
1. Clone ou baixe os arquivos para a sua máquina (`index.html`, `styles.css`, `app.js`).
2. Abra o Explorador de Arquivos do seu Sistema Operacional.
3. Dê um **duplo clique** no arquivo `index.html`.
4. *Pronto!* O projeto abrirá no seu navegador padrão (Google Chrome, Firefox, Safari ou Edge) de forma local e já estará gerando dados e simulando o monitoramento da missão.

*(Opcional: Desenvolvedores podem abrir a pasta no VS Code e usar a extensão "Live Server" para desenvolvimento em tempo real).*

---

## 🎮 Painel do Engenheiro (Como testar)

Para avaliar a robustez do sistema, utilize o painel no canto inferior direito:

1. **Simular Falhas:** Clique nos botões vermelhos/laranjas para forçar a queda de sinal com a Terra, superaquecimento ou perda de painéis solares. Observe a IA agindo sozinha!
2. **Ações de Reparo Manual:** Uma vez que um sistema quebre, você pode atuar manualmente como Engenheiro Chefe e usar os botões verdes para restaurá-lo individualmente.
3. **IA Auto-Reparo:** Se as coisas fugirem do controle, clique no botão roxo `Iniciar IA de Auto-Reparo` e observe o painel de log (canto esquerdo) enquanto a nave conserta todos os problemas sequencialmente.

---
*Construído com excelência técnica e foco na experiência do usuário.* 🌌

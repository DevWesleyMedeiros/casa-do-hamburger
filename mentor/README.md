# Mentor da Casa do Hambúrguer

Agente para estudar e evoluir este projeto. Não tem servidor nem chave de API:
o modelo é o do seu harness.

## Instalação

1. Copie a pasta `mentor/` para a raiz do `casa-do-hamburger`.
2. Na raiz, rode `node mentor/instalar.mjs`.
3. Abra o projeto no harness e peça: `Mentor, me apresente o projeto`.

O instalador só acrescenta um bloco marcado ao `AGENTS.md` e ao `CLAUDE.md` (cria se faltar).
Para remover: `node mentor/instalar.mjs --remover` e apague a pasta.

| Harness                | Como carrega                          |
| ---------------------- | ------------------------------------- | -------- |
| Codex, Antigravity     | `AGENTS.md`                           | OpenCode |
| Claude Code            | `CLAUDE.md` importando `AGENTS.md`    |
| VS Code (Copilot Chat) | `AGENTS.md`, se a opção estiver ativa |
| Outros                 | peça: "Leia mentor/MENTOR.md e siga"  |

## Manutenção

`knowledge/` é um retrato do commit `cfc618c`, último feito em 24/12/2016. Depois de features relevantes, peça: "Mentor, compare mentor/knowledge com o código atual e proponha atualizações."

## Economia de recursos

O agente consulta primeiro o projeto e, na web, se limita a 1 busca e 2 páginas por pergunta.
É uma instrução, não uma trava técnica: se o harness pedir aprovação para usar a web, mantenha-a ativa.

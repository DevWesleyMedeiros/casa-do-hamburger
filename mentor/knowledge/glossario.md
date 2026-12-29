# Glossário

## Produto e documentação
| Termo | Significado |
|---|---|
| PRD | documento de requisitos do produto; aqui, papel das REGRAS_DE_NEGOCIO |
| RF / RNF | requisito funcional (o que faz) / não funcional (como deve ser) |
| RN | regra de negócio, ex.: RN-ORDER-05 |
| US | história de usuário |
| ADR | registro de uma decisão de arquitetura e seu motivo |
| MVP / DoD | versão mínima útil / critérios de "pronto" |

## Arquitetura
| Termo | Significado |
|---|---|
| Route, Controller, Service, Repository | endereço, tradução HTTP, regra de negócio, acesso a dados |
| Middleware | etapa que a requisição atravessa antes ou depois da rota |
| DTO | formato do que entra ou sai, sem expor o registro cru |
| Schema (Zod) | contrato que valida dados em tempo de execução |
| Snapshot Pattern | copiar nome, preço e imagem no pedido para preservar o histórico |
| Máquina de estados | mapa das mudanças de status permitidas |
| Soft delete | marcar `deletedAt` em vez de apagar |

## Frontend
| Termo | Significado |
|---|---|
| SPA | página única que troca telas no navegador |
| Hook | função React que reaproveita estado e efeitos |
| TanStack Query | cache e sincronização de dados do servidor |
| Query key | identificador de um dado no cache |
| Invalidação | marcar o cache como velho para buscar de novo |
| Mutation | operação que altera dados |
| UI otimista / rollback | mostrar o resultado antes da resposta / desfazer se falhar |
| Zustand | estado de interface, como drawer e modal |
| Interceptor | função que trata requisições ou respostas do Axios |
| SSR / SSG | renderizar no servidor a cada pedido / no build (conceitos de Next.js) |

## Backend, dados e segurança
| Termo | Significado |
|---|---|
| Prisma / ORM | acesso ao banco com tipos em vez de SQL manual |
| Migration | mudança versionada no schema |
| Transação | grupo de operações que vale por inteiro ou não vale |
| `FOR UPDATE` | lock de linha até o fim da transação |
| Race condition | resultado errado por requisições simultâneas |
| Idempotência | repetir a operação não muda o resultado |
| JWT | token assinado; não é criptografado por padrão |
| Cookie httpOnly | cookie que o JavaScript da página não lê |
| Hash (bcrypt, SHA-256) | impressão digital sem caminho de volta |
| CORS | Quais origens o navegador deixa ler respostas |
| CSRF / XSS | ação forjada usando sua sessão / script injetado na página |
| IDOR | acessar recurso alheio trocando o ID |
| Rate limiting | limite de tentativas por período |
| Regras OWASP | Diretrizes de boas práticas, padrões e controles de segurança mantidos por uma comunidade global para orientar o desenvolvimento de software seguro.
| Magic bytes | primeiros bytes que revelam o tipo real do arquivo |

## Ferramentas
| Termo | Significado |
|---|---|
| Vite | servidor de desenvolvimento e build do front |
| Bun | gerenciador de pacotes e runtime usado nos scripts |
| Firebase Auth | confirma a identidade Google; a sessão é do próprio backend |
| Cloudinary / Resend | imagens / e-mails |
| Vitest, Supertest, Playwright | testes, chamadas à API, testes no navegador |
| CI / CD | validar mudanças automaticamente / publicar automaticamente |

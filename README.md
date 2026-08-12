# Registro de Disponibilidade

Sistema web para registrar dias disponíveis, definir a escala final em uma área administrativa e gerar relatórios em PDF somente com as pessoas efetivamente escaladas.

## Funcionalidades

- calendário mensal para registro de disponibilidade;
- seleção de várias datas por participante;
- painel administrativo para fixar ou remover pessoas da escala;
- relatório diário com disponíveis e escalados separados;
- exportação em PDF apenas da escala confirmada;
- armazenamento persistente em Cloudflare D1;
- interface responsiva para celular e computador.

## Tecnologias

- TypeScript, React e Next.js/Vinext;
- Cloudflare Workers e D1;
- Drizzle ORM;
- CSS responsivo.

## Requisitos

- Node.js 22.13 ou superior;
- npm;
- ambiente Cloudflare/Sites com um banco D1 vinculado como `DB`.

## Executar localmente

```bash
npm install
npm run dev
```

O servidor de desenvolvimento usa um banco D1 local simulado pelo Wrangler.

## Banco de dados

As tabelas são definidas em `db/schema.ts`. As migrações estão em `drizzle/`:

- `availability`: disponibilidades informadas pelos participantes;
- `assignments`: pessoas confirmadas na escala pelo administrador.

Em uma nova publicação, crie ou vincule um banco D1 e aplique as migrações na ordem numérica. O vínculo esperado pela aplicação é `DB`.

Exemplo de manifesto para ChatGPT Sites:

```json
{
  "d1": "DB",
  "r2": null
}
```

O identificador do site publicado originalmente não foi incluído neste repositório. Assim, uma nova instalação cria seus próprios recursos e não copia os registros atuais.

## Comandos

```bash
npm run dev
npm run build
npm test
npm run lint
npm run db:generate
```

## Estrutura principal

```text
app/                 telas e rotas da API
app/api/availability registro e consulta de disponibilidades
app/api/assignments  administração da escala confirmada
db/                  conexão e definição das tabelas
drizzle/             migrações SQL
public/              arquivos estáticos
worker/              entrada do Cloudflare Worker
```

## Segurança

Nenhuma senha, token ou credencial do ambiente publicado está incluída no código-fonte.

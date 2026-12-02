# Portfólio — Kézia Ketillen

Portfólio pessoal em **Angular 18** (componentes standalone), publicado em
<https://portifolio-rho-gray.vercel.app>.

## Estrutura

Todo o conteúdo fica em `src/app/data/`; os componentes só renderizam esses dados.

| Arquivo | Conteúdo |
| --- | --- |
| `profile.data.ts` | Nome, resumo, e-mail, links (GitHub, LinkedIn, **Lattes**) e currículo |
| `skills.data.ts` | Competências por área, com os projetos que comprovam cada uma |
| `experience.data.ts` | Experiência profissional e acadêmica |
| `featured-projects.data.ts` | Projetos, categorias (web, mobile) e destaques |
| `education.data.ts` | Formação, prêmios e cursos |
| `designs.data.ts` | Protótipos do Figma incorporados |

Para ligar uma competência a um projeto, use o `id` do projeto no campo `evidence`.

## Rodando localmente

```bash
npm install
npm start          # http://localhost:4200
npm run build      # gera dist/portfolio
```

## Docker

```bash
docker build -t portfolio .
docker run --rm -p 8080:80 portfolio   # http://localhost:8080
```

## CI

O workflow `.github/workflows/ci.yml` faz o build da aplicação e da imagem Docker a cada push e Pull Request na `main`.

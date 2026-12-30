# Thiago Arcoverde

**Software Engineer** · .NET · C# · Backend

[Portfólio](https://thiagoarcoverde.dev/) · [GitHub](https://github.com/ThiagoArcoverde) · [LinkedIn](https://www.linkedin.com/in/thiago-arcoverde/)

> Portfólio pessoal focado em engenharia de software, APIs e soluções backend confiáveis.

Construído com React e Vite, este projeto reúne experiência profissional, tecnologias, projetos, formas de contato e currículos para download em português, inglês e espanhol.

## Visão rápida

| Área | O que apresenta |
| --- | --- |
| **Experiência** | Atuação em sistemas financeiros, microsserviços, modernização e produtos de gestão. |
| **Especialidades** | .NET, C#, Node.js, React, Azure, AWS, Kafka, SQL, NoSQL e Docker. |
| **Projetos** | BatteryBar, Homevault e Rhythmia, com imagens e links para os repositórios. |
| **Freelas** | Demonstrações de landing pages e bots para Discord. |
| **Contato** | LinkedIn, GitHub, e-mail e currículos localizados. |

## Recursos

- Layout responsivo para desktop e dispositivos móveis.
- Página única com menu de navegação por seções.
- Conteúdo localizado em português, inglês e espanhol.
- Idioma selecionável pela URL com `?lang=pt-BR`, `?lang=en` ou `?lang=es`; a escolha fica salva no navegador e é usada quando a URL não informa um idioma válido.
- Identidade visual de café e código, com tema escuro (café puro) e claro (café com leite) salvo no navegador.
- Download do currículo correspondente ao idioma selecionado.
- Navegação por teclado, foco visível e estrutura semântica.

## Stack

`React 19` · `Vite` · `JavaScript` · `CSS` · `lucide-react`

## Começando

### Pré-requisitos

- Node.js 20.19 ou superior, ou 22.12 ou superior
- npm

### Instalar e executar

```bash
npm install
npm run dev
```

O Vite exibirá a URL local da aplicação no terminal.

### Comandos disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera o build de produção em `dist/`. |
| `npm run check` | Executa os testes e a validação de build do projeto. |
| `npm run preview` | Serve localmente o build gerado. |

## Estrutura

```text
src/
  assets/       PDFs de currículo e imagens dos projetos
  components/   Componentes reutilizáveis
  data/         Conteúdo localizado e dados do portfólio
  sections/     Blocos de conteúdo compostos pela página
  App.jsx       Composição e ordem das seções
  main.jsx      Inicialização do React
  style.css     Tokens, layout global e estilos responsivos
docs/
  ARCHITECTURE.md
```

O conteúdo repetível deve permanecer em `src/data/`. Componentes compartilhados ficam em `src/components/`, e blocos específicos da página ficam em `src/sections/`.

## Currículos

Os PDFs ficam em [src/assets/resume](src/assets/resume):

- `curriculo-thiago-arcoverde-pt-br.pdf`
- `curriculo-thiago-arcoverde-en.pdf`
- `curriculo-thiago-arcoverde-es.pdf`

Os arquivos e nomes usados no download são associados ao idioma em [src/data/locales.js](src/data/locales.js). Ao substituir um currículo, mantenha o nome do arquivo ou atualize a referência correspondente.

## GitHub Pages

O site é publicado no GitHub Pages, no domínio `thiagoarcoverde.dev`. A base é relativa (`./`), definida em [vite.config.mjs](vite.config.mjs), então o mesmo build também funciona em `/Portfolio/`.

Se a configuração de deploy ou o caminho base forem alterados, execute `npm run check` e confira os assets gerados em `dist/`.

## Arquitetura

Consulte [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para conhecer as decisões de organização, acessibilidade, responsividade e limites de dependências do projeto.

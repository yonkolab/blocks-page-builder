# 🎨 BLOCKS Page Builder

Um construtor de páginas visual moderno construído com React, TypeScript e Vite. Este projeto permite criar páginas web dinâmicas através de uma interface drag-and-drop intuitiva, sem necessidade de conhecimento técnico em programação.

## ✨ Características

- **Interface Drag & Drop**: Arraste e solte componentes para criar páginas rapidamente
- **Componentes Pré-construídos**: Biblioteca rica de componentes reutilizáveis
- **Preview em Tempo Real**: Visualize suas mudanças instantaneamente
- **Responsivo**: Crie páginas que se adaptam a diferentes tamanhos de tela
- **Exportação de Código**: Gere código React limpo e otimizado
- **Tema Personalizável**: Sistema de temas flexível com suporte a customização
- **Sem Autenticação**: Acesso direto sem necessidade de login

## 🚀 Tecnologias Utilizadas

- **React 18** - Biblioteca de interface de usuário
- **TypeScript** - Tipagem estática para JavaScript
- **Vite** - Build tool moderna e rápida
- **Ant Design** - Biblioteca de componentes UI
- **Craft.js** - Framework para editores drag-and-drop
- **React Router** - Roteamento client-side
- **TanStack Query** - Gerenciamento de estado e cache
- **Axios** - Cliente HTTP

## 📦 Instalação

1. Clone o repositório:
```bash
git clone git@github.com:leandroruel/poc-page-builder.git
cd blocks-page-builder
```

2. Instale as dependências:
```bash
yarn install
```

3. Inicie o servidor de desenvolvimento:
```bash
yarn dev
```

4. Abra [http://localhost:5173](http://localhost:5173) no seu navegador

## 🛠️ Scripts Disponíveis

- `yarn dev` - Inicia o servidor de desenvolvimento
- `yarn build` - Gera build de produção
- `yarn preview` - Visualiza o build de produção
- `yarn lint` - Executa o linter ESLint

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── editor/         # Componentes específicos do editor
│   └── admin/          # Componentes administrativos
├── hooks/              # Custom hooks
├── layouts/            # Layouts da aplicação
├── pages/              # Páginas da aplicação
├── routes/             # Configuração de rotas
├── themes/             # Sistema de temas
└── utils/              # Utilitários e helpers
```

## 🎯 Funcionalidades Principais

### Editor Visual
- Interface drag-and-drop intuitiva
- Painel de propriedades para customização
- Preview em tempo real
- Undo/Redo para operações

### Componentes Disponíveis
- Textos e títulos
- Imagens e galerias
- Botões e links
- Formulários
- Containers e layouts
- Componentes customizados

### Sistema de Temas
- Temas pré-definidos
- Customização de cores
- Tipografia personalizável
- Espaçamentos configuráveis

## 🔧 Configuração

### Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto (se necessário):

```env
VITE_API_CONTEXT_PATH=/api
```

### Personalização
O projeto está estruturado para fácil extensão:
- Adicione novos componentes em `src/components/editor/`
- Crie novos temas em `src/themes/`
- Configure rotas adicionais em `src/routes/`

## 📱 Responsividade

O page builder gera páginas que são automaticamente responsivas, adaptando-se a:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

## 🚀 Deploy

Para fazer deploy em produção:

```bash
yarn build
```

Os arquivos de build estarão na pasta `dist/` e podem ser servidos por qualquer servidor web estático.

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas, por favor abra uma [issue](https://github.com/leandroruel/poc-page-builder/issues) no GitHub.

---

**Desenvolvido com ❤️ usando React, TypeScript e Vite**

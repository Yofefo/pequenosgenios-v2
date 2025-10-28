# Pequenos Gênios - Landing Page

Uma landing page de alta conversão para o produto "Pequenos Gênios", desenvolvida com Next.js e Tailwind CSS.

## 🚀 Deploy na Vercel

### Opção 1: Deploy Automático via GitHub

1. **Conecte seu repositório ao GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit - Landing page Pequenos Gênios"
   git push origin main
   ```

2. **Conecte à Vercel:**
   - Acesse [vercel.com](https://vercel.com)
   - Faça login com sua conta GitHub
   - Clique em "New Project"
   - Selecione o repositório `pequenosgenios-v2`
   - Clique em "Deploy"

### Opção 2: Deploy via Vercel CLI

1. **Instale o Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Faça o deploy:**
   ```bash
   vercel
   ```

3. **Siga as instruções no terminal**

## 🛠️ Desenvolvimento Local

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Execute o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Abra [http://localhost:3000](http://localhost:3000) no seu navegador**

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css      # Estilos globais
│   ├── layout.tsx       # Layout principal
│   └── page.tsx         # Página principal (Landing Page)
├── components/          # Componentes reutilizáveis (futuro)
└── lib/                 # Utilitários (futuro)
```

## 🎨 Características da Landing Page

- ✅ **Design Responsivo** - Funciona perfeitamente em mobile e desktop
- ✅ **SEO Otimizado** - Meta tags e estrutura otimizada para buscadores
- ✅ **Alta Conversão** - CTAs estratégicos e copy persuasivo
- ✅ **Performance** - Carregamento rápido com Next.js
- ✅ **Moderno** - Design limpo com Tailwind CSS

## 📱 Seções Incluídas

1. **Header** - Logo e CTA principal
2. **Hero** - Título impactante e CTAs principais
3. **Benefícios** - 3 pilares do produto
4. **Depoimentos** - Social proof com avaliações
5. **CTA Final** - Oferta com desconto e garantia
6. **Footer** - Links importantes e informações

## 🔧 Personalização

Para personalizar a landing page:

1. **Cores:** Edite as classes Tailwind no arquivo `page.tsx`
2. **Textos:** Modifique os textos diretamente no componente
3. **Imagens:** Adicione imagens na pasta `public/` e referencie-as
4. **CTAs:** Atualize os links dos botões para suas páginas de checkout

## 📈 Próximos Passos

- [ ] Adicionar analytics (Google Analytics, Facebook Pixel)
- [ ] Implementar formulários de captura de leads
- [ ] Adicionar mais seções (FAQ, Garantia, etc.)
- [ ] Otimizar imagens e performance
- [ ] Implementar A/B testing

## 🆘 Suporte

Para dúvidas ou suporte, entre em contato através do GitHub Issues.
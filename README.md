# NgSheet — Tabela Interativa com Seleção de Células em Angular

NgSheet é um projeto que demonstra uma tabela dinâmica desenvolvida em Angular, com funcionalidades avançadas de interação semelhantes às encontradas em ferramentas como Handsontable e Google Sheets.

O objetivo é oferecer uma solução **leve, customizável** e **totalmente construída com Angular**, sem dependências externas complexas.

---

## ✨ Recursos

- 🖱 **Seleção de múltiplas células** via clique e arraste  
- 🔤 **Edição direta** das células com `<input>`  
- 📋 **Copiar seleção** (Ctrl + C) no formato compatível com Excel/Sheets  
- 🧹 **Apagar seleção** (Delete / Backspace)  
- 🖥 **Eventos de teclado globais** para melhor usabilidade  
- 🎨 Facilmente estilizado e personalizável  
- ⚡ Totalmente baseado em Angular (Standalone Components)

---

## 🚀 Tecnologias usadas

- **Angular 17+**
- **TypeScript**
- **CSS/SCSS**
- Event listeners como `@HostListener` para captura global de teclado

---

## 📂 Estrutura básica

src/app/new-table/
│── new-table.component.ts
│── new-table.component.html
│── new-table.component.scss

---

## 🛠 Como executar o projeto

1. Instale as dependências:

```bash
npm install

ng serve -o

http://localhost:4200/

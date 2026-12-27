# Painel Telecom

Painel de reparos (BAs) publicado via GitHub Pages.

- `index.html`: o painel.
- `escala-gpon.html`: a escala GPON.
- `atividades.csv` e os `.json`: dados gravados pelo robô; o painel lê sozinho e confere a cada 10 min.
- `lib/`: bibliotecas em versão fixa (Chart.js 4.4.1, SheetJS 0.20.3, jsPDF 4.2.1, AutoTable 5, ExcelJS 4.4.0) e o estilo pronto (`painel.css`).

**Atenção:** este repositório é público. O `atividades.csv` tem endereço (rua, número e complemento), mantido porque a operação usa, e nomes de colaboradores. O `reincidencia.json` também tem nomes.

## Quando mudar classes de estilo no index.html

O `lib/painel.css` é gerado pelo Tailwind 3. Se usar uma classe nova, gere de novo:

    npx tailwindcss@3 -c lib/src/tailwind.config.js -i lib/src/painel.css -o lib/painel.css --minify

A regra de área de risco existe em dois lugares: `index.html` (`arSit`) e `.github/scripts/movimento.py`.

# Portfólio — Luiz Felipe

Site estático (HTML, CSS e JavaScript puro), sem etapa de build.

## Estrutura
```
index.html
css/     themes.css · style.css · responsive.css
js/      theme.js · animations.js · main.js
images/  goias-por-dentro.webp · alia-farma.webp
render.yaml
```

## Rodar localmente
```
python3 -m http.server 8000
```
Depois acesse http://localhost:8000

## Publicar no GitHub
```
git init
git add .
git commit -m "Portfólio inicial"
git branch -M main
git remote add origin https://github.com/Luiz-Felipe581/NOME-DO-REPO.git
git push -u origin main
```
(Opcional) GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Publicar no Render
1. Em render.com: **New → Static Site** (ou **Blueprint**, que lê o `render.yaml`).
2. Conecte o repositório do GitHub.
3. Build Command: vazio · Publish Directory: `.`
4. Deploy. Cada `git push` na `main` atualiza o site automaticamente.

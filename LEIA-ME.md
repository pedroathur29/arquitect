# Site de demonstração de estúdio de arquitetura

Site estático (HTML, CSS e JavaScript), sem backend. Todo o conteúdo que muda de cliente para cliente fica em **`js/config.js`**.

## Personalizar para um novo cliente
1. **Dados do estúdio**: abra `js/config.js` e troque nome, slogan, WhatsApp (DDD + número, sem 55), e-mail, endereço, horários, redes, cor de destaque e textos das seções. Cada campo tem um comentário em português.
2. **Fotos**: coloque as fotos em `img/` (veja "Preparar fotos") e aponte para elas em `fotos`, `filosofia`, `projetos` e `servicos`. Escreva o `alt` de cada imagem.
3. **Projetos, equipe, serviços e etapas**: edite as listas `projetos`, `equipe`, `servicos` e `processo.etapas`. Para um site real, apague a frase de `aviso`.
4. **Pré-visualização do WhatsApp**: troque `img/og.jpg` (1200x630) e rode `node tools/aplicar-config.js`. Ele reescreve título, descrição e tags do link compartilhado em `index.html`. Em `site.url`, coloque o endereço final do site.
5. Abra `index.html` (ou rode `python -m http.server`) e confira.

## Preparar fotos
`arquivo: "casa-1"` usa `img/casa-1-640.avif`, `-800`, `-1024`, `-1280` e `-1600`. Para gerar essas versões a partir de JPGs, rode (precisa de Python com Pillow):

    python tools/preparar-fotos.py pasta-com-os-jpgs

O script cria os arquivos em `img/` e mostra a `largura` e a `altura` de cada foto para colar na configuração.
Também é possível usar uma foto única, com extensão: `arquivo: "minha-foto.jpg"`.

## O que não está na configuração
A planta da seção Processo é um desenho fixo (SVG em `index.html`). Os nomes dos ambientes dela ficam lá.

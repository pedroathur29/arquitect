/* Atualiza as tags do <head> do index.html (título, descrição e pré-visualização do WhatsApp)
   com os dados de js/config.js. As redes sociais NÃO executam JavaScript, por isso estas tags
   precisam estar escritas no HTML. Uso (na pasta do site):   node tools/aplicar-config.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const raiz = path.join(__dirname, '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(raiz, 'js/config.js'), 'utf8'), ctx);
const C = ctx.window.SITE;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const url = C.site.url.replace(/\/?$/, '/');
const imagem = /^https?:/.test(C.site.imagemCompartilhamento) ? C.site.imagemCompartilhamento : url + C.site.imagemCompartilhamento.replace(/^\.?\//, '');
// pré-carrega a foto da primeira tela (acelera o carregamento; o JavaScript só a descobriria mais tarde)
const topo = C.fotos.topo, ehArquivo = /\.[a-z0-9]{3,5}$/i.test(topo.arquivo), L = C.site.largurasImagem;
const preload = ehArquivo
  ? `<link rel="preload" as="image" href="${esc(C.site.pastaImagens + topo.arquivo)}" fetchpriority="high">`
  : `<link rel="preload" as="image" href="${esc(C.site.pastaImagens + topo.arquivo + '-' + (L.includes(1024) ? 1024 : L[L.length >> 1]) + '.avif')}" imagesrcset="${L.map(w => esc(C.site.pastaImagens + topo.arquivo + '-' + w + '.avif') + ' ' + w + 'w').join(', ')}" imagesizes="(max-width:900px) 155vw, 100vw" fetchpriority="high">`;
const bloco = `<!-- config:inicio (gerado por tools/aplicar-config.js a partir de js/config.js) -->
<title>${esc(C.estudio.nomeCompleto)}</title>
<meta name="description" content="${esc(C.site.descricao)}">
<link rel="canonical" href="${esc(url)}">
${preload}
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${esc(C.estudio.nomeCompleto)}">
<meta property="og:title" content="${esc(C.estudio.nomeCompleto)}">
<meta property="og:description" content="${esc(C.site.descricao)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(imagem)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(C.fotos.topo.alt)}">
<meta name="twitter:card" content="summary_large_image">
<!-- config:fim -->`;
const arq = path.join(raiz, 'index.html');
const html = fs.readFileSync(arq, 'utf8');
const novo = html.replace(/<!-- config:inicio[\s\S]*?<!-- config:fim -->/, () => bloco);
if (novo === html) console.log('Nada mudou: as tags já estavam atualizadas.');
else { fs.writeFileSync(arq, novo); console.log('index.html atualizado: título, descrição e pré-visualização.'); }

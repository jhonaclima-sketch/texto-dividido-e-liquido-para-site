var MODELOS = [
  /* ---------- TEXTO DIVIDIDO ---------- */
  {tipo:'dividido', nome:'Clássico Roxo', palavra:'CRIATIVO', c1:'#a78bfa', abertura:14, vel:'.45s', meio:'passe o mouse',
   desc:'O efeito original: a palavra se parte ao meio, a parte de cima sobe e a de baixo desce.'},
  {tipo:'dividido', nome:'Revela o Meio', palavra:'PORTFÓLIO', c1:'#22d3ee', abertura:22, vel:'.55s', meio:'jonathan fragoso',
   desc:'Abertura maior que revela um texto escondido entre as duas metades. Ótimo para capa de portfólio.'},
  {tipo:'dividido', nome:'Duas Cores', palavra:'DESIGN', c1:'#f472b6', c2:'#38bdf8', abertura:13, vel:'.45s',
   desc:'Cada metade com sua cor: rosa em cima, azul embaixo. O corte fica ainda mais visível.'},
  {tipo:'dividido', nome:'Deslize Lateral', palavra:'MOVIMENTO', c1:'#fbbf24', abertura:18, vel:'.5s', variante:'deslize',
   desc:'Em vez de abrir para cima e para baixo, as metades fogem para lados opostos.'},
  {tipo:'dividido', nome:'Corte Diagonal', palavra:'FUTURO', c1:'#a3e635', abertura:14, vel:'.5s', variante:'diagonal',
   desc:'O corte é inclinado, como uma lâmina atravessando a palavra na diagonal.'},
  {tipo:'dividido', nome:'Contorno Vazio', palavra:'LEVEZA', c1:'#e879f9', abertura:16, vel:'.55s', variante:'contorno', meio:'só o contorno',
   desc:'As metades são só o contorno das letras, sem preenchimento. Visual leve e elegante.'},
  {tipo:'dividido', nome:'Elástico', palavra:'PULSO', c1:'#fb7185', abertura:15, vel:'.6s', variante:'elastico',
   desc:'As metades abrem com um quique elástico no final, cheio de energia.'},
  {tipo:'dividido', nome:'Inclinado', palavra:'VELOCIDADE', c1:'#34d399', abertura:14, vel:'.45s', variante:'inclinado',
   desc:'Ao abrir, as metades também inclinam, dando sensação de rapidez.'},
  {tipo:'dividido', nome:'Abertura Ampla', palavra:'HORIZONTE', c1:'#facc15', abertura:28, vel:'.8s', meio:'novos caminhos',
   desc:'Abertura bem larga e lenta, com frase escondida no meio. Feito para títulos grandes.'},
  {tipo:'dividido', nome:'Neon Noturno', palavra:'CIDADE', c1:'#818cf8', abertura:14, vel:'.45s', variante:'neon',
   desc:'Letras com brilho neon que se partem. Combina com fundo escuro e páginas noturnas.'},

  /* ---------- TEXTO LÍQUIDO ---------- */
  {tipo:'liquido', nome:'Varredura Roxa', palavra:'MARÉ', c1:'#a78bfa', vel:'.8s',
   desc:'O efeito original: a linha vertical varre a palavra e enche as letras de roxo.'},
  {tipo:'liquido', nome:'Degradê Oceano', palavra:'ONDA', c1:'#22d3ee', c2:'#2563eb', vel:'.9s', variante:'degrade',
   desc:'O preenchimento é um degradê do ciano para o azul, como água do mar.'},
  {tipo:'liquido', nome:'Enche de Baixo', palavra:'CAFÉ', c1:'#fb923c', vel:'.9s', variante:'debaixo',
   desc:'O líquido sobe de baixo para cima, como uma xícara enchendo, com linha horizontal.'},
  {tipo:'liquido', nome:'Da Direita', palavra:'AURORA', c1:'#f472b6', vel:'.9s', variante:'direita',
   desc:'A varredura vem da direita para a esquerda, ao contrário do padrão.'},
  {tipo:'liquido', nome:'Neon Verde', palavra:'BRILHO', c1:'#4ade80', vel:'.8s', variante:'neon',
   desc:'Preenchimento com brilho neon verde, bem chamativo sobre fundo escuro.'},
  {tipo:'liquido', nome:'Lento e Suave', palavra:'CALMA', c1:'#7dd3fc', vel:'1.7s',
   desc:'Varredura bem lenta e relaxante, para páginas de bem-estar e terapia.'},
  {tipo:'liquido', nome:'Dourado', palavra:'LUXO', c1:'#f59e0b', c2:'#fde68a', vel:'1s', variante:'degrade',
   desc:'Degradê dourado enchendo as letras. Perfeito para marcas premium.'},
  {tipo:'liquido', nome:'Fogo', palavra:'FOGO', c1:'#ef4444', c2:'#f97316', vel:'.7s', variante:'degrade',
   desc:'Degradê do vermelho para o laranja com varredura rápida, cheio de calor.'},
  {tipo:'liquido', nome:'Arco-Íris', palavra:'VIBRA', c1:'#f472b6', c2:'#22d3ee', vel:'1.1s', variante:'degrade',
   desc:'Do rosa ao ciano em uma varredura só. Alegre e impossível de ignorar.'},
  {tipo:'liquido', nome:'Contorno Fino', palavra:'SONHO', c1:'#c4b5fd', vel:'1.2s', variante:'fino',
   desc:'Contorno delicado e preenchimento lilás suave, para títulos românticos.'}
];

/* ---------- geração do código para copiar ---------- */
function codigoDividido(m){
  var classe = 'texto-dividido' + (m.variante ? ' ' + m.variante : '');
  var meio = m.meio ? '<span class="meio">' + m.meio + '</span>' : '';
  var extra = '';
  if (m.variante === 'deslize') extra =
    '\n.texto-dividido.deslize:hover::before{transform:translate(-18px,-4px)}' +
    '\n.texto-dividido.deslize:hover::after{transform:translate(18px,4px)}';
  if (m.variante === 'diagonal') extra =
    '\n.texto-dividido.diagonal::before{clip-path:polygon(0 0,100% 0,100% 32%,0 68%)}' +
    '\n.texto-dividido.diagonal::after{clip-path:polygon(0 68%,100% 32%,100% 100%,0 100%)}' +
    '\n.texto-dividido.diagonal:hover::before{transform:translate(-6px,-12px)}' +
    '\n.texto-dividido.diagonal:hover::after{transform:translate(6px,12px)}';
  if (m.variante === 'contorno') extra =
    '\n.texto-dividido.contorno::before,.texto-dividido.contorno::after{color:transparent;-webkit-text-stroke:2px var(--c1)}';
  if (m.variante === 'elastico') extra =
    '\n.texto-dividido.elastico::before,.texto-dividido.elastico::after{transition-timing-function:cubic-bezier(.34,1.8,.4,1)}';
  if (m.variante === 'inclinado') extra =
    '\n.texto-dividido.inclinado:hover::before{transform:translateY(calc(var(--abertura) * -1)) skewX(-10deg)}' +
    '\n.texto-dividido.inclinado:hover::after{transform:translateY(var(--abertura)) skewX(-10deg)}';
  if (m.variante === 'neon') extra =
    '\n.texto-dividido.neon::before,.texto-dividido.neon::after{text-shadow:0 0 14px var(--c1),0 0 42px var(--c1)}';

  return '<!-- ' + m.nome + ' — texto dividido (só CSS) -->\n' +
  '<style>\n' +
  '.texto-dividido{\n' +
  '  --c1:' + m.c1 + ';            /* cor da metade de cima */\n' +
  '  --c2:' + (m.c2 || m.c1) + ';            /* cor da metade de baixo */\n' +
  '  --abertura:' + m.abertura + 'px;      /* quanto a palavra abre */\n' +
  '  --vel:' + m.vel + ';            /* velocidade da animação */\n' +
  '  position:relative;display:inline-block;color:transparent;\n' +
  '  font-family:Arial Black,Arial,sans-serif;font-size:64px;line-height:1.05;\n' +
  '}\n' +
  '.texto-dividido::before,.texto-dividido::after{\n' +
  '  content:attr(data-text);position:absolute;inset:0;\n' +
  '  transition:transform var(--vel) cubic-bezier(.22,1,.36,1);\n' +
  '}\n' +
  '.texto-dividido::before{color:var(--c1);clip-path:inset(0 0 50% 0)}\n' +
  '.texto-dividido::after{color:var(--c2);clip-path:inset(50% 0 0 0)}\n' +
  '.texto-dividido:hover::before{transform:translateY(calc(var(--abertura) * -1))}\n' +
  '.texto-dividido:hover::after{transform:translateY(var(--abertura))}\n' +
  '.texto-dividido .meio{\n' +
  '  position:absolute;left:50%;top:50%;white-space:nowrap;pointer-events:none;\n' +
  '  transform:translate(-50%,-50%) scale(.7);opacity:0;\n' +
  '  font-family:monospace;font-size:13px;letter-spacing:.28em;\n' +
  '  text-transform:uppercase;color:#888;transition:.35s ease .05s;\n' +
  '}\n' +
  '.texto-dividido:hover .meio{opacity:1;transform:translate(-50%,-50%) scale(1)}' +
  extra + '\n' +
  '</style>\n\n' +
  '<!-- troque a palavra nos DOIS lugares: no data-text e no texto -->\n' +
  '<span class="' + classe + '" data-text="' + m.palavra + '">' + m.palavra + meio + '</span>';
}

function codigoLiquido(m){
  var classe = 'texto-liquido' + (m.variante ? ' ' + m.variante : '');
  var extra = '';
  if (m.variante === 'degrade') extra =
    '\n.texto-liquido.degrade::before{color:transparent;' +
    'background:linear-gradient(92deg,var(--c1),var(--c2));' +
    '-webkit-background-clip:text;background-clip:text}';
  if (m.variante === 'debaixo') extra =
    '\n.texto-liquido.debaixo::before{clip-path:inset(100% 0 0 0)}' +
    '\n.texto-liquido.debaixo:hover::before{clip-path:inset(0 0 0 0)}' +
    '\n.texto-liquido.debaixo::after{left:-2%;top:100%;width:104%;height:3px;transition:top var(--vel) ease,opacity .15s}' +
    '\n.texto-liquido.debaixo:hover::after{left:-2%;top:0}';
  if (m.variante === 'direita') extra =
    '\n.texto-liquido.direita::before{clip-path:inset(0 0 0 100%)}' +
    '\n.texto-liquido.direita:hover::before{clip-path:inset(0 0 0 0)}' +
    '\n.texto-liquido.direita::after{left:calc(100% - 3px)}' +
    '\n.texto-liquido.direita:hover::after{left:0}';
  if (m.variante === 'neon') extra =
    '\n.texto-liquido.neon::before{text-shadow:0 0 16px var(--c1),0 0 44px var(--c1)}';
  if (m.variante === 'fino') extra =
    '\n.texto-liquido.fino{-webkit-text-stroke-width:1.2px}';

  return '<!-- ' + m.nome + ' — texto líquido (só CSS) -->\n' +
  '<style>\n' +
  '.texto-liquido{\n' +
  '  --c1:' + m.c1 + ';            /* cor do contorno e do líquido */\n' +
  '  --c2:' + (m.c2 || m.c1) + ';            /* segunda cor (degradê) */\n' +
  '  --vel:' + m.vel + ';            /* velocidade da varredura */\n' +
  '  position:relative;display:inline-block;color:transparent;\n' +
  '  -webkit-text-stroke:2px var(--c1);\n' +
  '  font-family:Arial Black,Arial,sans-serif;font-size:64px;line-height:1.05;\n' +
  '}\n' +
  '.texto-liquido::before{\n' +
  '  content:attr(data-text);position:absolute;inset:0;color:var(--c1);\n' +
  '  -webkit-text-stroke:0;clip-path:inset(0 100% 0 0);\n' +
  '  transition:clip-path var(--vel) ease;\n' +
  '}\n' +
  '.texto-liquido::after{ /* a linha que varre a palavra */\n' +
  '  content:"";position:absolute;top:-6%;left:0;width:3px;height:112%;\n' +
  '  border-radius:3px;background:var(--c1);box-shadow:0 0 12px var(--c1);\n' +
  '  opacity:0;transition:left var(--vel) ease,opacity .15s ease;\n' +
  '}\n' +
  '.texto-liquido:hover::before{clip-path:inset(0 0 0 0)}\n' +
  '.texto-liquido:hover::after{left:calc(100% - 3px);opacity:1}' +
  extra + '\n' +
  '</style>\n\n' +
  '<!-- troque a palavra nos DOIS lugares: no data-text e no texto -->\n' +
  '<span class="' + classe + '" data-text="' + m.palavra + '">' + m.palavra + '</span>';
}

function codigoDoModelo(m){ return m.tipo === 'dividido' ? codigoDividido(m) : codigoLiquido(m); }

/* ---------- montagem dos cartões ---------- */
var grade = document.getElementById('grade');
var contador = document.getElementById('contador');
var filtroAtual = 'todos';
var buscaAtual = '';

function normalizar(s){
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}

function estiloPalavra(m){
  var s = '--c1:' + m.c1 + ';--vel:' + m.vel;
  if (m.c2) s += ';--c2:' + m.c2;
  if (m.abertura) s += ';--abertura:' + m.abertura + 'px';
  return s;
}

function renderizar(){
  var visiveis = MODELOS.filter(function(m){
    var okFiltro = filtroAtual === 'todos' || m.tipo === filtroAtual;
    var alvo = normalizar(m.nome + ' ' + m.palavra + ' ' + m.desc + ' ' + (m.tipo === 'dividido' ? 'dividido' : 'liquido'));
    return okFiltro && alvo.indexOf(normalizar(buscaAtual)) !== -1;
  });

  contador.textContent = visiveis.length + (visiveis.length === 1 ? ' modelo encontrado' : ' modelos encontrados') +
    (filtroAtual === 'todos' ? '' : filtroAtual === 'dividido' ? ' · texto dividido' : ' · texto líquido');

  if (!visiveis.length){
    grade.innerHTML = '<div class="vazio">Nenhum modelo com esse nome.<br>Tente buscar por “neon”, “diagonal” ou “degradê”.</div>';
    return;
  }

  grade.innerHTML = visiveis.map(function(m){
    var i = MODELOS.indexOf(m);
    var longa = m.palavra.length > 7 ? ' longa' : '';
    var meio = (m.tipo === 'dividido' && m.meio) ? '<span class="meio">' + m.meio + '</span>' : '';
    return '<article class="cartao">' +
      '<div class="palco" data-palco="' + i + '" title="Passe o mouse ou toque">' +
        '<span class="palavra ' + m.tipo + (m.variante ? ' ' + m.variante : '') + longa + '" data-text="' + m.palavra + '" style="' + estiloPalavra(m) + '">' + m.palavra + meio + '</span>' +
      '</div>' +
      '<div class="info">' +
        '<div class="linha-nome"><h3>' + m.nome + '</h3>' +
        '<span class="etiqueta ' + m.tipo + '">' + (m.tipo === 'dividido' ? 'dividido' : 'líquido') + '</span></div>' +
        '<p>' + m.desc + '</p>' +
        '<div class="acoes">' +
          '<button class="btn-copiar" type="button" data-copiar="' + i + '">Copiar código</button>' +
          '<button class="btn-codigo" type="button" data-ver="' + i + '" aria-expanded="false">Ver código</button>' +
        '</div>' +
      '</div>' +
      '<pre class="codigo" id="codigo-' + i + '"></pre>' +
    '</article>';
  }).join('');
}

/* toque liga/desliga o efeito (celular não tem hover) */
grade.addEventListener('click', function(e){
  var palco = e.target.closest('[data-palco]');
  if (palco){
    palco.querySelector('.palavra').classList.toggle('ativo');
    return;
  }
  var btnCopiar = e.target.closest('[data-copiar]');
  if (btnCopiar){ copiar(MODELOS[+btnCopiar.dataset.copiar], btnCopiar); return; }
  var btnVer = e.target.closest('[data-ver]');
  if (btnVer){
    var i = +btnVer.dataset.ver;
    var pre = document.getElementById('codigo-' + i);
    if (!pre.textContent) pre.textContent = codigoDoModelo(MODELOS[i]);
    var aberto = pre.classList.toggle('aberto');
    btnVer.textContent = aberto ? 'Ocultar código' : 'Ver código';
    btnVer.setAttribute('aria-expanded', aberto);
  }
});

/* hero também responde ao toque */
document.querySelectorAll('.hero .palavra').forEach(function(el){
  el.addEventListener('click', function(){ el.classList.toggle('ativo'); });
});

/* ---------- copiar ---------- */
var toast = document.getElementById('toast');
var toastTimer;
function mostrarToast(msg){
  toast.textContent = msg;
  toast.classList.add('mostrar');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove('mostrar'); }, 2600);
}
function copiar(modelo, botao){
  var texto = codigoDoModelo(modelo);
  function sucesso(){
    botao.textContent = 'Copiado ✓';
    botao.classList.add('copiado');
    mostrarToast('Código do modelo “' + modelo.nome + '” copiado. É só colar no seu HTML.');
    setTimeout(function(){ botao.textContent = 'Copiar código'; botao.classList.remove('copiado'); }, 2200);
  }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(texto).then(sucesso, function(){ copiarManual(texto, sucesso); });
  } else {
    copiarManual(texto, sucesso);
  }
}
function copiarManual(texto, sucesso){
  var ta = document.createElement('textarea');
  ta.value = texto;
  ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); sucesso(); }
  catch (err) { mostrarToast('Não consegui copiar automaticamente — use “Ver código” e copie manualmente.'); }
  document.body.removeChild(ta);
}

/* ---------- busca e filtros ---------- */
document.getElementById('busca').addEventListener('input', function(e){
  buscaAtual = e.target.value.trim();
  renderizar();
});
document.querySelectorAll('.filtro').forEach(function(btn){
  btn.addEventListener('click', function(){
    document.querySelectorAll('.filtro').forEach(function(b){ b.classList.remove('ativo'); });
    btn.classList.add('ativo');
    filtroAtual = btn.dataset.filtro;
    renderizar();
  });
});

/* ---------- tema claro/escuro ---------- */
var btnTema = document.getElementById('btnTema');
function aplicarTema(tema){
  document.documentElement.setAttribute('data-tema', tema);
  document.getElementById('iconeTema').textContent = tema === 'escuro' ? '☀️' : '🌙';
  document.getElementById('textoTema').textContent = tema === 'escuro' ? 'Tema claro' : 'Tema escuro';
}
btnTema.addEventListener('click', function(){
  var atual = document.documentElement.getAttribute('data-tema');
  aplicarTema(atual === 'escuro' ? 'claro' : 'escuro');
});
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches){
  aplicarTema('claro');
}

document.getElementById('totalModelos').textContent = MODELOS.length + ' modelos';
renderizar();

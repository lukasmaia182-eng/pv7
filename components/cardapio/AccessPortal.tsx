'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, BookOpen, Check, ClipboardList, Download, Layers3, Sparkles, Thermometer, X } from 'lucide-react'
import { bases, bonuses, cards } from './catalog'
import '@/app/pv1/seuacesso/access.css'

type Recipe = (typeof cards)[number]

function RecipeDialog({ recipe, onClose }: { recipe: Recipe; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return <dialog className="modal" ref={dialogRef} onClose={onClose} aria-labelledby="recipe-title">
    <button className="modal-close" aria-label="Fechar ficha" onClick={() => dialogRef.current?.close()}><X size={20}/></button>
    <span className="eyebrow">FICHA {String(recipe.id).padStart(3, '0')} · BARRA MENDIANT</span>
    <h2 id="recipe-title">{recipe.title}</h2>
    <p>Uma barra com acabamento simples e ingredientes em destaque. Rendimento aproximado: 1 barra; ajuste à capacidade da sua forma.</p>
    <h3>Ingredientes</h3>
    <ul><li>100 g de {recipe.base.chocolate}</li><li>{recipe.topping.amount}</li></ul>
    <h3>Passo a passo</h3>
    <ol><li>Higienize e seque a forma. Pique o chocolate e faça a temperagem conforme as instruções do fabricante. Temperatura de trabalho de referência: {recipe.base.temp}.</li><li>Despeje o chocolate temperado na forma, bata suavemente para eliminar bolhas e distribua o acabamento sobre a superfície ainda fluida.</li><li>Deixe cristalizar em local fresco e seco. Desenforme quando a barra estiver firme e soltar da forma. Embale somente depois de estabilizada.</li></ol>
    <p><strong>Atenção:</strong> as temperaturas são referências; siga a embalagem do chocolate. Identifique alergênicos e defina a validade após testes do seu processo.</p>
    <button className="more-button" onClick={() => window.print()}><Download size={14} style={{display:'inline',verticalAlign:'middle',marginRight:6}}/> Imprimir ou salvar como PDF</button>
  </dialog>
}

export function AccessPortal() {
  const [search, setSearch] = useState('')
  const [baseFilter, setBaseFilter] = useState('Todas')
  const [visible, setVisible] = useState(8)
  const [selected, setSelected] = useState<Recipe | null>(null)
  const filtered = useMemo(() => cards.filter(card => (baseFilter === 'Todas' || card.base.name === baseFilter) && card.title.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR').trim())), [search, baseFilter])

  return <div className="access">
    <header className="access-header"><div className="access-wrap header-inner">
      <a className="access-logo" href="#inicio" aria-label="Cardápio Visual, início">CARDÁPIO VISUAL<small>BARRAS PREMIUM</small></a>
      <nav className="access-nav" aria-label="Navegação principal"><a href="#fichas">Fichas</a><a href="#comecar">Comece aqui</a><a href="#bonus">Conteúdos extras</a><span className="access-badge">Área do cardápio</span></nav>
    </div></header>
    <main className="access-wrap access-main" id="inicio">
      <div className="breadcrumb">Início <span aria-hidden="true"> / </span> Seu acesso</div>
      <section className="hero" aria-labelledby="welcome-title">
        <div className="hero-copy"><span className="eyebrow">✦ UM NOVO COMEÇO, UMA BARRA DE CADA VEZ</span>
          <h1 id="welcome-title">Seu universo de<br/><em>barras premium.</em></h1>
          <p>Boas-vindas ao seu espaço de criação. Explore combinações, descubra técnicas e transforme chocolate em momentos especiais.</p>
          <a className="primary-link" href="#fichas">Explorar meu cardápio <ArrowRight size={15}/></a>
        </div><div className="hero-image" role="img" aria-label="Barras artesanais de chocolate com pistache"/></section>
      <div className="stats" aria-label="O que você encontra aqui">
        <div className="stat"><Layers3 size={21}/><div><strong>100 combinações</strong><span>para se inspirar e criar</span></div></div>
        <div className="stat"><BookOpen size={21}/><div><strong>Passo a passo</strong><span>para consultar na cozinha</span></div></div>
        <div className="stat"><Sparkles size={21}/><div><strong>Ideias para vender</strong><span>do preparo à apresentação</span></div></div>
        <div className="stat"><Download size={21}/><div><strong>Pronto para imprimir</strong><span>salve cada ficha em PDF</span></div></div>
      </div>
      <section className="content-section" id="comecar"><div className="section-heading"><div><span className="eyebrow">SUA JORNADA COMEÇA AQUI</span><h2 className="section-title">Primeiros passos</h2><p className="section-sub">Tudo o que você precisa para começar com mais confiança.</p></div></div>
        <div className="start-grid"><a className="start-card" href="#guias"><div className="start-top"><Thermometer size={21}/><small>01 / APRENDA</small></div><h3>O segredo do brilho</h3><p>Conheça os cuidados básicos da temperagem.</p></a><a className="start-card" href="#fichas"><div className="start-top"><BookOpen size={21}/><small>02 / CRIE</small></div><h3>Escolha sua primeira ficha</h3><p>Encontre uma combinação para chamar de sua.</p></a><a className="start-card" href="#bonus"><div className="start-top"><ClipboardList size={21}/><small>03 / ORGANIZE</small></div><h3>Prepare-se para vender</h3><p>Explore ideias de apresentação e divulgação.</p></a></div>
      </section>
      <section className="content-section" id="fichas"><div className="section-heading"><div><span className="eyebrow">SEU CARDÁPIO VISUAL</span><h2 className="section-title">Inspiração em cada barra</h2><p className="section-sub">100 combinações de chocolates e acabamentos para explorar.</p></div><a className="text-link" href="#guias">Ver orientações <ArrowDown size={12} style={{display:'inline'}}/></a></div>
        <div className="filters"><label className="sr-only" htmlFor="card-search">Buscar combinação</label><input className="search" id="card-search" type="search" placeholder="Busque um sabor ou ingrediente..." value={search} onChange={e => { setSearch(e.target.value); setVisible(8) }}/><label className="sr-only" htmlFor="base-filter">Filtrar por chocolate</label><select className="filter" id="base-filter" value={baseFilter} onChange={e => { setBaseFilter(e.target.value); setVisible(8) }}><option value="Todas">Todos os chocolates</option>{bases.map(base => <option key={base.name}>{base.name}</option>)}</select></div>
        <p className="note" aria-live="polite" style={{margin:'0 0 14px'}}>{filtered.length} {filtered.length === 1 ? 'combinação encontrada' : 'combinações encontradas'}</p>
        <div className="card-grid">{filtered.slice(0, visible).map(card => <article className="recipe-card" key={card.id}><span className="recipe-no">FICHA {String(card.id).padStart(3, '0')} · MENDIANT</span><h3>{card.title}</h3><p>Chocolate nobre, acabamento especial e um toque de criatividade.</p><button onClick={() => setSelected(card)}>Abrir ficha <ArrowRight size={13} style={{display:'inline',verticalAlign:'middle'}}/></button></article>)}</div>
        {filtered.length === 0 && <p className="empty">Nenhuma combinação encontrada. Experimente buscar outro ingrediente.</p>}
        {visible < filtered.length && <button className="more-button" onClick={() => setVisible(v => v + 12)}>Ver mais combinações</button>}
        <p className="note">Estas fichas são variações de uma mesma técnica de barra mendiant. Os resultados podem variar conforme o chocolate, a forma e o ambiente.</p>
      </section>
      <section className="content-section" id="guias"><div className="section-heading"><div><span className="eyebrow">PARA CONSULTAR SEMPRE</span><h2 className="section-title">Seu guia essencial</h2><p className="section-sub">Pequenos cuidados fazem toda a diferença no resultado.</p></div></div>
        <div className="guide-grid"><details className="guide"><summary>Temperagem sem complicação</summary><p>A temperagem organiza os cristais da manteiga de cacau e ajuda a obter brilho e boa contração. Use chocolate nobre, tigela e utensílios completamente secos e um termômetro culinário.</p><ol><li>Derreta delicadamente, seguindo a temperatura máxima do fabricante.</li><li>Resfrie e volte à temperatura de trabalho indicada para o tipo de chocolate. Teste uma pequena quantidade em papel: ela deve começar a firmar uniformemente em ambiente adequado.</li><li>Trabalhe em forma limpa e seca. Coberturas fracionadas geralmente não exigem temperagem; siga o rótulo.</li></ol></details><details className="guide"><summary>Higiene, armazenamento e validade</summary><p>Higienize mãos, utensílios e superfícies e evite contato do chocolate com água. Trabalhe em ambiente fresco, seco e sem odores fortes. Proteja o produto da luz e da umidade; mudanças bruscas de temperatura podem causar manchas.</p><p>A validade depende da formulação, ingredientes, embalagem e armazenamento. Faça testes e siga a legislação sanitária local; não use uma validade genérica para recheios perecíveis. Informe alergênicos e contaminação cruzada.</p></details><details className="guide"><summary>Recheio crocante de pistache</summary><p>Para experimentar o estilo Dubai, misture 70 g de pasta de pistache própria para confeitaria com 30 g de kataifi tostado e frio. Faça uma casca com chocolate temperado e deixe cristalizar. Coloque uma camada fina de recheio, deixando espaço nas bordas e para a base; feche com chocolate temperado e deixe cristalizar.</p><p>A proporção é um ponto de partida: teste textura, compatibilidade e validade dos ingredientes utilizados. Verifique alergênicos como trigo, leite e castanhas.</p></details><details className="guide"><summary>Embalagem e apresentação</summary><p>Depois de totalmente cristalizada, embale a barra em material próprio para contato com alimentos e proteja-a em caixa. Identifique ingredientes, alergênicos, lote e validade definida para sua produção. Mantenha o armazenamento recomendado em todas as etapas de entrega.</p></details></div>
      </section>
      <section className="content-section" id="bonus"><div className="section-heading"><div><span className="eyebrow">IDEIAS PARA IR ALÉM</span><h2 className="section-title">Conteúdos extras</h2><p className="section-sub">Um ponto de partida para organizar suas próximas criações.</p></div></div><div className="guide-grid">{bonuses.map(bonus => <details className="guide" key={bonus.tag}><summary><span className="bonus-label">{bonus.tag}</span>{bonus.title}</summary><p>{bonus.body}</p></details>)}</div><p className="note"><Check size={12} style={{display:'inline',verticalAlign:'middle'}}/> Conteúdo educacional. Preços e resultados dependem da sua operação.</p></section>
    </main><footer className="access-footer"><div className="access-wrap footer-inner"><span>CARDÁPIO VISUAL · BARRAS PREMIUM</span><span>Feito para acompanhar sua criatividade, uma barra de cada vez.</span></div></footer>
    {selected && <RecipeDialog recipe={selected} onClose={() => setSelected(null)} />}
  </div>
}

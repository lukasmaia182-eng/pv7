'use client'

import { useEffect, useRef } from 'react'
import { Clock3, Download, Lightbulb, Snowflake, Thermometer, TriangleAlert, X } from 'lucide-react'
import { cards } from './catalog'

type Recipe = (typeof cards)[number]

export function RecipeDialog({ recipe, onClose }: { recipe: Recipe; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return <dialog className="modal recipe-modal" ref={dialogRef} onClose={onClose} aria-labelledby="recipe-title">
    <div className="recipe-actions">
      <span>FICHA {String(recipe.id).padStart(3, '0')} / 100</span>
      <div><button className="print-recipe" onClick={() => window.print()}><Download size={15}/> Imprimir ou salvar em PDF</button><button className="modal-close" aria-label="Fechar ficha" onClick={() => dialogRef.current?.close()}><X size={21}/></button></div>
    </div>
    <article className="recipe-sheet">
      <header className="sheet-header"><div><span>BARRAS DE CHOCOLATE</span><strong>PREMIUM</strong></div><div className="sheet-header-right"><b>SEU CARDÁPIO VISUAL</b><span>Fichas para criar e encantar</span></div></header>
      <div className="sheet-intro">
        <div className="sheet-intro-text"><div className="sheet-number">FICHA <strong>{String(recipe.id).padStart(3, '0')}</strong></div><h2 id="recipe-title">{recipe.title}</h2><p>Uma barra artesanal com chocolate nobre e {recipe.topping.name}, feita para encantar em cada detalhe.</p><div className="sheet-facts"><div><Clock3 size={21}/><span><b>Preparo</b>Conforme sua produção</span></div><div><Snowflake size={21}/><span><b>Cristalização</b>Até firmar</span></div><div><span className="fact-icon">▦</span><span><b>Rendimento</b>1 barra aproximada</span></div><div><Thermometer size={21}/><span><b>Trabalho</b>{recipe.base.temp}</span></div></div></div>
        <img className="sheet-hero" src={recipe.image} alt={`Imagem ilustrativa de barra de chocolate com ${recipe.topping.name}`}/>
      </div>
      <div className="sheet-body-grid"><div className="sheet-panel"><h3>Ingredientes</h3><ul><li>100 g de {recipe.base.chocolate}</li><li>{recipe.topping.amount}</li></ul><h3>Temperagem</h3><p>Temperatura de trabalho de referência: <strong>{recipe.base.temp}</strong>. Siga as instruções do fabricante para derreter e temperar o chocolate escolhido.</p></div><div className="sheet-panel"><h3>Modo de preparo</h3><ol className="sheet-steps"><li><b>Prepare:</b> higienize e seque bem os utensílios e a forma. Separe os ingredientes.</li><li><b>Tempere:</b> pique e tempere o chocolate conforme as instruções da embalagem.</li><li><b>Molde:</b> despeje na forma e bata suavemente para eliminar bolhas.</li><li><b>Finalize:</b> distribua {recipe.topping.name} sobre o chocolate ainda fluido.</li><li><b>Cristalize:</b> deixe firmar em local fresco e seco, desenforme e embale depois de estabilizar.</li></ol></div></div>
      <section className="sheet-process"><h3>Passo a passo em fotos</h3><div className="sheet-process-grid">{['Moldagem', 'Decoração', 'Barra pronta'].map((label, index) => <div key={label}><div className={`process-photo process-photo-${index}`} role="img" aria-label={`Imagem ilustrativa: ${label.toLowerCase()}`}/><b><span>{index + 1}</span> {label}</b></div>)}</div><small>Imagens ilustrativas; a cor e os detalhes da sua barra variam conforme os ingredientes.</small></section>
      <div className="sheet-tips"><section><h3><Lightbulb size={20}/> Dica premium</h3><p>Use ingredientes secos e mantenha os utensílios livres de umidade para um acabamento mais bonito.</p></section><section><h3><Snowflake size={20}/> Conservação</h3><p>Guarde em local fresco e seco, protegido da luz, do calor e de odores fortes.</p></section><section><h3><TriangleAlert size={20}/> Alergênicos</h3><p>Confira os rótulos de todos os ingredientes e informe os alergênicos e riscos de contaminação cruzada.</p></section></div>
      <div className="sheet-bottom-note">Custos, preço de venda e validade devem ser calculados e testados para sua produção.</div>
      <footer className="sheet-footer"><strong>BARRAS DE CHOCOLATE PREMIUM</strong><span>Seu cardápio visual · Ficha {String(recipe.id).padStart(3, '0')}</span></footer>
    </article>
  </dialog>
}

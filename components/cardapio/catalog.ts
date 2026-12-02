export const bases = [
  { name: 'Meio amargo', chocolate: 'chocolate meio amargo nobre', temp: '31–32 °C' },
  { name: 'Ao leite', chocolate: 'chocolate ao leite nobre', temp: '29–30 °C' },
  { name: 'Branco', chocolate: 'chocolate branco nobre', temp: '28–29 °C' },
  { name: '70% cacau', chocolate: 'chocolate 70% cacau nobre', temp: '31–32 °C' },
  { name: 'Ruby', chocolate: 'chocolate ruby nobre', temp: '28–29 °C' },
  { name: 'Blend clássico', chocolate: 'mistura de chocolate meio amargo e ao leite nobre', temp: 'conforme o fabricante' },
  { name: 'Branco com baunilha', chocolate: 'chocolate branco nobre com baunilha em pó própria para chocolate', temp: '28–29 °C' },
  { name: 'Ao leite com canela', chocolate: 'chocolate ao leite nobre com uma pitada de canela em pó', temp: '29–30 °C' },
  { name: 'Meio amargo com café', chocolate: 'chocolate meio amargo nobre com café solúvel bem fino', temp: '31–32 °C' },
  { name: 'Branco caramelizado', chocolate: 'chocolate branco caramelizado nobre', temp: 'conforme o fabricante' },
]

export const toppings = [
  { name: 'pistache', amount: '15 g de pistache torrado sem sal, picado' },
  { name: 'amêndoas', amount: '15 g de amêndoas torradas, picadas' },
  { name: 'castanha de caju', amount: '15 g de castanha de caju torrada, picada' },
  { name: 'noz-pecã', amount: '15 g de noz-pecã torrada, picada' },
  { name: 'avelã', amount: '15 g de avelã torrada, picada' },
  { name: 'coco', amount: '12 g de coco seco sem açúcar, levemente tostado' },
  { name: 'framboesa', amount: '8 g de framboesa liofilizada' },
  { name: 'cranberry', amount: '12 g de cranberry desidratado, picado' },
  { name: 'nibs de cacau', amount: '10 g de nibs de cacau' },
  { name: 'flor de sal', amount: '1 g de flor de sal, distribuída delicadamente' },
]

const toppingPhotos = ['pistache', 'amendoas', 'caju', 'peca', 'avela', 'coco', 'framboesa', 'cranberry', 'nibs', 'sal']

export const cards = bases.flatMap((base, baseIndex) => toppings.map((topping, toppingIndex) => ({
  id: baseIndex * toppings.length + toppingIndex + 1,
  title: `${base.name} com ${topping.name}`,
  image: `/images/recipes/${baseIndex === 4 ? 'ruby-' : [2, 6, 9].includes(baseIndex) ? 'branco-' : ''}${toppingPhotos[toppingIndex]}.png`,
  base,
  topping,
})))

export const bonuses = [
  { title: 'Plano dos primeiros 30 pedidos', tag: 'BÔNUS 01', body: 'Escolha três sabores, faça uma pequena produção-teste e fotografe cada barra. Organize uma lista de contatos, ofereça uma primeira leva com prazo claro e registre pedidos e pagamentos. A cada dez vendas, revise os custos e peça opiniões sobre sabor e apresentação.' },
  { title: 'Guia de precificação e lucro', tag: 'BÔNUS 02', body: 'Some chocolate, recheio, decoração, embalagem e perdas de cada unidade. Acrescente despesas proporcionais e sua mão de obra. Para aplicar margem sobre o preço de venda, divida o custo total por 1 menos a margem desejada. Exemplo: custo de R$ 10 e margem de 30% resultam em preço de aproximadamente R$ 14,29.' },
  { title: 'Sabores sazonais', tag: 'BÔNUS 03', body: 'Páscoa: meio amargo com avelã. Dia das Mães: branco com framboesa. Dia dos Namorados: ruby com pistache. Natal: ao leite com cranberry e castanhas. Teste cada combinação antes de oferecer e adapte sua embalagem à ocasião.' },
  { title: 'Cardápio e orçamento', tag: 'BÔNUS 04', body: 'Modelo para WhatsApp: “Olá! Nossas barras artesanais estão disponíveis nos sabores [sabores], com [peso] cada. Valor: [preço]. Para encomendas, o prazo é [prazo]. Quantas unidades você gostaria?” No orçamento, confirme entrega, pagamento, alergênicos e validade definida para seu produto.' },
  { title: 'Kit de divulgação', tag: 'BÔNUS 05', body: 'Fotografe perto de uma janela: uma imagem da barra inteira, outra da textura e uma da embalagem. Legenda sugerida: “Chocolate feito com cuidado, finalizado com [ingrediente] e pronto para presentear. Encomendas pelo WhatsApp.” Inclua prazo, preço e disponibilidade reais.' },
  { title: 'Kits corporativos', tag: 'BÔNUS 06', body: 'Monte uma proposta com quantidade mínima, sabores, peso, prazo, personalização e entrega. Calcule amostras e embalagens antes de definir o preço. Confirme por escrito sinal, data e informações da etiqueta; produza somente após o aceite.' },
]

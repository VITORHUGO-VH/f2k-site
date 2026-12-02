/* Radar F2K: notícias do setor, resumidas com palavras próprias e com link para a fonte original.
   Formato de cada item:
   {data:'AAAA-MM-DD', tema:'mercado|tecnologia|sustentabilidade|cor|setor', titulo, resumo, porque, fonte, url}
   O item mais novo vai no topo da lista. */
window.RADAR_TEMAS = {
 mercado:{nome:'Mercado', img:'img/blog-equipe.jpg'},
 tecnologia:{nome:'Tecnologia', img:'img/blog-maquina.jpg'},
 sustentabilidade:{nome:'Sustentabilidade', img:'img/blog-pouch.jpg'},
 cor:{nome:'Cor e pré-impressão', img:'img/exp-cor.jpg'},
 setor:{nome:'Setor gráfico', img:'img/blog-tecnicos.jpg'}
};
window.RADAR = [
{
 data:'2026-11-27', tema:'tecnologia',
 titulo:'Caixa de bolo em papelão ondulado leva prêmios internacionais de flexografia',
 resumo:'Uma caixa de bolo em papelão ondulado, feita pela finlandesa Adara Pakkaus para a Boulangerie Marco, venceu sua categoria e o prêmio principal (Supreme Award) do FlexoTech, em Londres. Antes disso, a mesma peça já tinha levado ouro e Best of Show no prêmio de excelência da FTA, nos Estados Unidos, impressa com lineatura de 62 linhas por centímetro.',
 porque:'Mostra que o ondulado impresso em flexo pode chegar a um nível de detalhe que antes se associava a outros processos, desde que arquivo, clichê e máquina estejam bem acertados.',
 fonte:'packaging journal', url:'https://packaging-journal.de/en/tortenschachtel-made-from-corrugated-cardboard-wins-flexodruck-awards/'
},
{
 data:'2026-11-27', tema:'sustentabilidade',
 titulo:'Projeto europeu reúne 11 parceiros para criar embalagens alinhadas ao PPWR',
 resumo:'O projeto SABOR, com apoio da União Europeia, junta 11 organizações da Holanda, Espanha e Suécia para desenvolver embalagens de alimentos com material reciclado, incluindo filmes flexíveis de PEAD reciclado, PP reciclado e estruturas multicamada à base de fibra. O trabalho vai até dezembro de 2028 e prevê também um sistema de rastreabilidade que liga cada embalagem a um registro digital por meio de identificadores impressos.',
 porque:'Filme reciclado e códigos impressos para rastreio são duas coisas que mexem direto na impressão, porque o substrato muda o comportamento da tinta e o código precisa sair legível em qualquer tiragem.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/partners-aims-to-develop-ppwr-ready-packaging-in-new-eu-backed-project/'
},
{
 data:'2026-11-27', tema:'setor',
 titulo:'As regras de embalagem que pesam em 2027',
 resumo:'Um levantamento da Packaging Gateway reúne as normas que devem orientar o setor no próximo ano. O regulamento europeu de embalagens (PPWR) já vale desde 12 de agosto de 2026, junto com os limites de PFAS para embalagens em contato com alimentos, e nos Estados Unidos sete estados já têm leis de responsabilidade estendida do produtor para embalagens.',
 porque:'Quem exporta, ou fornece para marcas que exportam, vai sentir essas exigências na escolha de materiais e tintas, e quanto antes isso entrar na conversa com o cliente, menos retrabalho lá na frente.',
 fonte:'Packaging Gateway', url:'https://www.packaging-gateway.com/features/the-packaging-regulations-that-matter-in-2027/'
},
{
 data:'2026-11-26', tema:'mercado',
 titulo:'Gráficas do Nordeste apostam em embalagens, rótulos e flexografia',
 resumo:'Reportagem sobre a indústria gráfica do Rio Grande do Norte mostra empresas diversificando a produção e destaca o crescimento de embalagens, rótulos, etiquetas e flexografia na região, especialmente em Pernambuco e no Ceará. Um dos desafios citados é o de clientes que chegam com artes criadas em aplicativos de IA que nem sempre estão prontas para impressão.',
 porque:'Arquivo bonito na tela não é arquivo pronto para clichê. A conferência na pré-impressão continua sendo o que evita retrabalho na máquina.',
 fonte:'Tribuna do Norte', url:'https://tribunadonorte.com.br/economia/industria-grafica-do-rn-amplia-sua-atuacao-e-investe-em-novos-mercados'
},
{
 data:'2026-11-26', tema:'sustentabilidade',
 titulo:'Henkel e WWF Alemanha firmam parceria pela economia circular das embalagens',
 resumo:'A fabricante de adesivos e revestimentos Henkel e a WWF Alemanha anunciaram uma parceria de longo prazo para avançar na economia circular das embalagens.',
 porque:'Adesivos e revestimentos influenciam diretamente se uma embalagem flexível pode ou não ser reciclada. Mudanças na estrutura do material podem mudar também tintas, branco e verniz na impressão.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/henkel-and-wwf-germany-partner-to-advance-packaging-circularity/'
},
{
 data:'2026-11-24', tema:'tecnologia',
 titulo:'Comexi instala laminadora sem solvente em convertedora belga',
 resumo:'A Flexprinter, impressora de embalagens flexíveis da Bélgica, instalou uma laminadora sem solvente da Comexi. Até então a empresa laminava em linha nas próprias impressoras, e o novo equipamento permite trabalhar estruturas duplex e triplex com filmes finos, além de substratos mais grossos e combinações de papel e filme.',
 porque:'Separar impressão e laminação libera a impressora para rodar mais. Quem imprime filme para laminar precisa de clichê e arquivo pensados para impressão no verso.',
 fonte:'Print Industry News', url:'https://www.printindustry.news/story/53065/spotlight-on-key-investments-in-the-printing-industry-week-of-november-24-2026'
},
{
 data:'2026-11-23', tema:'tecnologia',
 titulo:'BW Converting compra fabricante italiana de impressoras flexográficas',
 resumo:'A BW Converting adquiriu a Expert Srl, fabricante de impressoras flexográficas com sede perto de Verona, na Itália. Com a compra, o portfólio passa a incluir impressoras de tambor central e de cores sobrepostas para embalagens flexíveis, e a Expert ganha acesso a uma rede global de vendas e assistência.',
 porque:'Mais opções de impressoras de tambor central no mercado significam mais convertedoras investindo em flexografia de banda larga, o que pede clichês preparados para alta velocidade.',
 fonte:'Packaging & Labelling', url:'https://www.packaging-labelling.com/pressreleases/bw-converting-expands-flexographic-press-portfolio-with-acquisition'
},
{
 data:'2026-11-19', tema:'setor',
 titulo:'Presidente da Abigraf assume a Confederação Latino-Americana da Indústria Gráfica',
 resumo:'Julião Flaves Gaúna, presidente da Abigraf Nacional, foi eleito para comandar a Conlatingraf e se torna o terceiro brasileiro a ocupar o cargo.',
 porque:'Um brasileiro à frente da entidade latino-americana dá mais voz à indústria gráfica do país nas discussões do setor na região.',
 fonte:'Abigraf', url:'https://abigraf.org.br/abigraf-marca-presenca-na-flexo-labels-expo-2026-maior-evento-dos-setores-de-flexografia-rotulos-e-embalagens-da-america-latina/'
},
{
 data:'2026-11-18', tema:'sustentabilidade',
 titulo:'União Europeia apresenta modelo de rótulo para as novas regras de ecodesign',
 resumo:'A Comissão Europeia divulgou um protótipo com o layout comum de rótulo exigido pelo regulamento de ecodesign do bloco.',
 porque:'Regras de rotulagem costumam aumentar a quantidade de informação na embalagem. Mais texto em menos espaço exige clichê com boa definição em letras pequenas.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/sustainable-packaging-summit-2026/'
},
{
 data:'2026-11-12', tema:'cor',
 titulo:'Acordo amplia oferta de perfis ICC para flexografia',
 resumo:'A Hybrid Software e a Toyo Ink assinaram, em 12 de novembro, um acordo mundial de distribuição de perfis ICC.',
 porque:'Perfis de cor confiáveis ajudam a prova e o impresso a conversarem, e reduzem o tempo de acerto de cor na máquina.',
 fonte:'Flexo In Foco', url:'https://flexoinfoco.com.br/bolg-desafios-impressao-flexografica/'
},
{
 data:'2026-11-11', tema:'sustentabilidade',
 titulo:'Só 18% das embalagens plásticas são recicladas em 50 mercados, aponta levantamento',
 resumo:'Dados do Packaging Data Hub indicam que apenas 18% das embalagens plásticas são recicladas no conjunto de 50 mercados analisados.',
 porque:'A pressão por embalagens mais recicláveis tende a crescer, com estruturas monomaterial e menos camadas. Isso muda substratos e o comportamento da tinta na impressão.',
 fonte:'Packaging News', url:'https://www.packagingnews.co.uk/news/environment'
}
];

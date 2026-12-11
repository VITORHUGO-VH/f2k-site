/* Radar F2K: notícias do setor, resumidas com palavras próprias e com link para a fonte original.
   Formato de cada item:
   {data:'AAAA-MM-DD', tema:'mercado|tecnologia|sustentabilidade|cor|setor', img:'img/radar/AAAA-MM-DD-slug.jpg', titulo, resumo, porque, fonte, url}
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
 data:'2026-12-11', tema:'sustentabilidade', img:'img/radar/2026-12-11-embalagem-papel-balas.jpg',
 titulo:'Embalagem de papel para balas e chocolates da Coveris ganha prêmio de sustentabilidade na Áustria',
 resumo:'A MonoFlexFibre Pure Twist, da Coveris, é uma embalagem à base de papel para balas, pirulitos e chocolates, pensada para substituir o plástico e seguir para a reciclagem junto com o papel. Ela roda nas máquinas de embalar já existentes com pouca ou nenhuma adaptação e levou o Green Packaging Star Award 2026 na categoria de produto ambientalmente amigável, em cerimônia realizada em Viena no fim de novembro.',
 porque:'Trocar filme plástico por papel em embalagens pequenas muda o jeito como a tinta assenta e o ganho de ponto, então arte e clichê precisam ser ajustados ao novo substrato para manter as cores e os textos finos legíveis.',
 fonte:'The Packaging Portal', url:'https://www.thepackagingportal.com/industry-news/coveris-wins-green-packaging-star-award-for-paper-based-confectionery-packaging/'
},
{
 data:'2026-12-09', tema:'mercado', img:'img/radar/2026-12-09-flexiveis-terceiro-trimestre.jpg',
 titulo:'Consumo de embalagens flexíveis cresce no terceiro trimestre, mas a importação ganha espaço no Brasil',
 resumo:'Segundo a ABIEF, com dados da MaxiQuim, a produção nacional de embalagens plásticas flexíveis somou 569 mil toneladas no terceiro trimestre, 0,8% acima do trimestre anterior e 3% abaixo do mesmo período de 2025. O consumo aparente subiu 0,6%, para 590 mil toneladas, enquanto as importações cresceram 48,8% e chegaram a 7,8% do mercado. A produção com resina reciclada avançou 6,8% e já responde por 5% do volume.',
 porque:'Com mais embalagem importada disputando espaço, o convertedor nacional precisa competir em prazo e em qualidade de impressão, e um clichê bem resolvido ajuda a acertar a cor mais rápido e a perder menos material no acerto de máquina.',
 fonte:'Mundo do Plástico', url:'https://mundodoplastico.plasticobrasil.com.br/gestao/consumo-e-importacao-de-embalagens-flexiveis-crescem-no-terceiro-trimestre'
},
{
 data:'2026-12-09', tema:'mercado', img:'img/radar/2026-12-09-mercado-flexo-2031.jpg',
 titulo:'Flexografia deve voltar a crescer até 2031, puxada pelo papelão ondulado e pelas embalagens flexíveis',
 resumo:'Um estudo da Smithers projeta que o mercado mundial de impressão flexográfica passe de cerca de US$ 260 bilhões em 2026 para US$ 300 bilhões em 2031, com alta de aproximadamente 3% ao ano em valor e em volume, depois de cinco anos praticamente parados. Papelão ondulado e embalagens flexíveis somam 77% do valor do mercado, e a demanda por chapas e sleeves, que acompanha o volume impresso, começa a se recuperar da queda de 2022 a 2024.',
 porque:'É um sinal de fôlego para toda a cadeia da flexo, e o próprio estudo cita a alta e a falta de matérias-primas usadas em tintas, chapas e plásticos, o que deixa a previsibilidade de fornecimento e a parceria técnica ainda mais importantes.',
 fonte:'Labels & Labeling', url:'https://www.labelsandlabeling.com/news/conventional-printing/smithers-forecasts-flexo-rebound'
},
{
 data:'2026-12-09', tema:'tecnologia', img:'img/radar/2026-12-09-tinta-sem-acrilato.jpg',
 titulo:'Tinta flexográfica à base d\'água e sem acrilato é testada em sacola de papelão ondulado na Alemanha',
 resumo:'A Siegwerk desenvolveu a linha UniLeaf, de tintas flexográficas à base d\'água para papel e cartão, em que os acrilatos, normalmente de origem petroquímica, foram trocados por polímeros feitos de matérias-primas renováveis. A fabricante de papelão Klingele testou as tintas em produção na fábrica de Grünbach, imprimindo uma sacola de papelão ondulado com alça, e segundo a Siegwerk a secagem consumiu cerca de 15% menos energia do que com a linha anterior, a UniNature.',
 porque:'Se a tinta nova roda no processo atual sem grandes adaptações, como relatado no teste, a troca fica mais simples para quem imprime papel e ondulado, mas vale sempre validar transferência e ganho de ponto com o clichê e o anilox que já estão em uso.',
 fonte:'Print Industry News', url:'https://www.printindustry.news/story/53192/new-acrylate-free-flexographic-inks-tested-on-corrugated-cardboard'
},
{
 data:'2026-12-09', tema:'tecnologia', img:'img/radar/2026-12-09-inspecao-rotulos-farma.jpg',
 titulo:'Rotocon lança rebobinadeiras com inspeção para convertedores de rótulos, uma delas voltada à indústria farmacêutica',
 resumo:'A Rotocon apresentou as máquinas RSV e RSV-P, que fazem inspeção, corte e rebobinamento de rótulos numa só passada, a até 320 m/min e com tolerância de corte de ±0,2 mm. A RSV sai em 440 mm e 580 mm de largura, e a RSV-P, só em 440 mm, foi pensada para rótulos farmacêuticos e tem um acumulador antes das facas que permite conferir de novo os rótulos trocados antes do corte final.',
 porque:'Inspeção 100% no acabamento é cada vez mais exigida em rótulo de remédio, e qualquer defeito que vem do clichê, como falha em texto pequeno ou código, aparece ali e vira refugo, então a qualidade da gravação conta desde o começo.',
 fonte:'Packaging Gateway', url:'https://packaging-gateway.com/news/rotocon-rsv-rsv-p-label-systems'
},
{
 data:'2026-12-08', tema:'setor', img:'img/radar/2026-12-08-ms-logistica-reversa.jpg',
 titulo:'Mato Grosso do Sul dá mais prazo para 12 mil empresas comprovarem a logística reversa de embalagens',
 resumo:'O Imasul prorrogou de 30 de dezembro de 2026 para 25 de fevereiro de 2027 o prazo para fabricantes e importadores comprovarem, no sistema Sisrev/MS, a logística reversa das embalagens vendidas no estado em 2024. A convocação lista cerca de 12 mil CNPJs, inclusive de empresas de outros estados identificadas pelo código de barras GTIN dos produtos, e o órgão lembra que a prorrogação não afasta multas previstas na lei ambiental.',
 porque:'Quando o próprio código de barras da embalagem vira prova de onde o produto foi vendido, a marca passa a cuidar ainda mais da informação impressa, e o código bem legível na tiragem inteira depende de arquivo e clichê bem resolvidos.',
 fonte:'Campo Grande News', url:'https://www.campograndenews.com.br/brasil/cidades/ms-amplia-prazo-para-12-mil-empresas-comprovarem-reciclagem-de-embalagens'
},
{
 data:'2026-12-08', tema:'tecnologia', img:'img/radar/2026-12-08-impressora-flexo-seis-cores.jpg',
 titulo:'Convertedora polonesa que só imprimia em digital adota a flexografia para crescer em volume',
 resumo:'A Makuch Label, da Polônia, instalou uma impressora flexográfica Mark Andy Pro Series ao lado do seu parque digital, para atender pedidos maiores com custo menor sem largar as tiragens curtas. A máquina imprime em seis cores, tem registro automatizado por servomotores e sensores, e segundo a empresa trabalhos que levavam dois ou três dias em várias passadas numa impressora de uma cor agora ficam prontos em poucas horas.',
 porque:'É o caminho inverso do que muita gente imagina, com uma gráfica digital indo buscar a flexo justamente para ganhar escala, e com seis cores em registro automático o clichê bem gravado passa a ser o que garante que a cor bata de um pedido para o outro.',
 fonte:'Packaging Gateway', url:'https://packaging-gateway.com/news/makuch-label-mark-andy-press'
},
{
 data:'2026-12-03', tema:'sustentabilidade', img:'img/radar/2026-12-03-pao-filme-plastico.jpg',
 titulo:'Braskem e Valgroup criam embalagem flexível de alimentos com plástico de reciclagem química feito no Brasil',
 resumo:'As duas empresas desenvolveram uma embalagem flexível para alimentos em que tanto a resina de PP quanto o filme BOPP laminado são produzidos no país, a partir de resíduo plástico pós-consumo que tem poucas opções de reaproveitamento. A resina tem certificação ISCC PLUS pelo método de balanço de massa, e a Valgroup também é certificada na produção do filme e da embalagem final. O foco são snacks, biscoitos, chocolates e massas.',
 porque:'Para quem imprime, a boa notícia é que o filme de reciclagem química costuma se comportar como o virgem na máquina, então a marca ganha um apelo de circularidade sem obrigar a gráfica a refazer curvas de impressão do zero.',
 fonte:'Correio', url:'https://correio24horas.com.br/economia/empresas-desenvolvem-primeira-embalagem-flexivel-para-alimentos-100-produzida-no-brasil-a-partir-de-reciclagem-quimica-1226'
},
{
 data:'2026-12-02', tema:'mercado', img:'img/radar/2026-12-02-papelao-ondulado-outubro.jpg',
 titulo:'Expedição de papelão ondulado recua 1,9% em outubro, mas cresce por dia útil',
 resumo:'Segundo a Empapel, o Brasil expediu 384,4 mil toneladas de papelão ondulado em outubro, queda de 1,9% sobre outubro de 2025, num mês que teve um dia útil a menos. Na média por dia útil, a expedição subiu 1,8%, para 14,7 mil toneladas, e o resultado foi o terceiro maior para outubro desde 2005.',
 porque:'O volume segue alto e o mercado de caixas continua aquecido para o fim de ano, o que mantém a demanda por impressão flexográfica direta no ondulado e por clichês que aguentem tiragens longas.',
 fonte:'CNN Brasil, via Juruá 24 Horas', url:'https://jurua24horas.com/noticia/expedicao-de-papelao-ondulado-recua-19-em-outubro-aponta-empapel'
},
{
 data:'2026-12-03', tema:'tecnologia', img:'img/radar/2026-12-03-cold-foil-banda-estreita.jpg',
 titulo:'Kurz lança cold foil para flexografia de banda estreita',
 resumo:'A Kurz incluiu na linha Luxor/Alufin o filme de transferência a frio KPW AX, pensado para impressoras flexográficas de banda estreita. Ele aceita sobreimpressão para criar tons metálicos e detalhes finos, funciona em papel e em plástico, de rótulos e sleeves a embalagens flexíveis e tubos laminados, e é aplicado em linha sem grandes mudanças no equipamento. Vem em 10 mícrons, com uma versão de 6 mícrons.',
 porque:'Cold foil em linha dá efeito metálico sem passar por outra máquina, mas depende de um clichê de adesivo bem gravado e de registro preciso com as cores, porque é ali que o detalhe fino aparece ou se perde.',
 fonte:'Print Industry News', url:'https://www.printindustry.news/story/53141/news-in-brief-from-the-graphic-arts-industry-december-3-2026'
},
{
 data:'2026-12-01', tema:'tecnologia', img:'img/radar/2026-12-01-rotulos-impressao-hibrida.jpg',
 titulo:'Convertedora americana de rótulos instala segunda impressora digital híbrida em 18 meses',
 resumo:'A Northern Label Group, que produz rótulos e embalagens flexíveis em banda estreita para alimentos, bebidas e nutracêuticos, instalou sua segunda Bobst Digital Master 340, um ano e meio depois da primeira. O equipamento reúne em uma só passada impressão digital, foil, serigrafia rotativa, sleeves e acabamento, e a empresa continua operando também suas impressoras flexográficas.',
 porque:'Mostra como as convertedoras estão combinando digital e flexo, deixando a tiragem curta e personalizada para o digital e as tiragens maiores para a flexo, onde o clichê segue garantindo custo por unidade mais baixo.',
 fonte:'Label and Narrow Web', url:'https://www.labelandnarrowweb.com/breaking-news/northern-label-grows-with-second-bobst-digital-master-340-press/'
},
{
 data:'2026-12-02', tema:'setor', img:'img/radar/2026-12-02-ue-representante-ppwr.jpg',
 titulo:'União Europeia alivia regra de representante autorizado do PPWR',
 resumo:'Conselho e Parlamento Europeu fecharam um acordo provisório que suspende, até 1º de janeiro de 2032, a obrigação de o produtor de embalagens nomear um representante autorizado em cada país do bloco onde vende. Quem coloca menos de uma tonelada de embalagem por ano num mercado fica isento, e os países ainda podem dispensar microempresas acima desse limite. O acordo ainda precisa ser endossado pelas duas instituições antes da adoção formal.',
 porque:'Para marcas brasileiras que exportam embalagens ou produtos embalados para a Europa, isso tira um custo e uma burocracia do caminho, mas as exigências de material e rotulagem do PPWR continuam valendo e seguem chegando à arte e à impressão.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/eu-council-and-parliament-simplify-ppwrs-authorized-representative-rules/'
},
{
 data:'2026-12-02', tema:'sustentabilidade', img:'img/radar/2026-12-02-garrafa-agua-leve.jpg',
 titulo:'Garrafa de água mineral fica até 31% mais leve com redesenho',
 resumo:'A KEO, do Chipre, trabalhou com a Sidel para redesenhar sua linha de garrafas PET de água mineral nos formatos de 0,5 L a 1,5 L, reduzindo o peso em até 31%. O projeto usou um gargalo mais curto e leve, tampas presas à garrafa e uma nova paletização que aumentou em 10% a carga por palete.',
 porque:'Garrafa mais leve e com menos área costuma levar rótulo menor ou de outro formato, e cada mudança de embalagem desse tipo volta para a pré-impressão como arte nova e clichê novo.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/keo-and-sidel-reduce-pet-water-bottle-weight-by-up-to-31/'
},
{
 data:'2026-12-01', tema:'mercado', img:'img/radar/2026-12-01-papeis-embalagem-eua.jpg',
 titulo:'Papéis para embalagem acumulam alta de 4% no ano nos EUA',
 resumo:'O relatório mensal da AF&PA mostra que os embarques de papéis para embalagem nos Estados Unidos ficaram praticamente estáveis em outubro na comparação com outubro de 2025, mas acumulam alta de 4% nos dez primeiros meses do ano. O destaque foi o papel kraft para sacos e sacarias, com alta de 7,5% sobre outubro do ano passado e de 9% no acumulado.',
 porque:'O papel ganhando espaço nas embalagens mexe com a impressão, porque substrato poroso e absorvente pede ajuste de tinta, de anilox e de curva de ganho de ponto no clichê.',
 fonte:'Board Converting News', url:'https://boardconvertingnews.com/afpa-releases-october-2026-packaging-papers-monthly-report/'
},
{
 data:'2026-12-01', tema:'tecnologia', img:'img/radar/2026-12-01-caixa-pizza-ondulado.jpg',
 titulo:'Caixa de pizza premiada em papelão ondulado entra em produção em escala',
 resumo:'A chinesa Uchampak anunciou que sua caixa de pizza em papelão ondulado, vencedora do Red Dot Award 2026 na categoria embalagem de alimentos, está pronta para produção em volume para redes de restaurantes. Segundo a inscrição no prêmio, o desenho pode reduzir em 20% o uso de material, dispensa abas de encaixe e já vem com respiro integrado.',
 porque:'Caixa de delivery é vitrine da marca, e com menos material e ondas mais finas como a E e a F, a impressão direta no ondulado precisa de clichê bem ajustado para não marcar a onda nem perder detalhe.',
 fonte:'Pulp & Paper News', url:'https://www.pulpapernews.com/20261201/18445/award-winning-corrugated-pizza-box-ready-restaurant-chains'
},
{
 data:'2026-12-02', tema:'mercado', img:'img/radar/2026-12-02-mercado-tintas.jpg',
 titulo:'Mercado de tintas de impressão deve crescer puxado pelas embalagens',
 resumo:'Um levantamento da Maximize Market Research estima que o mercado global de tintas de impressão saia de US$ 27,07 bilhões em 2026 para US$ 42,92 bilhões em 2034, com as embalagens sustentando a demanda e as tintas à base d\'água à frente entre os tipos de produto. A matéria lembra também que a transição da Portaria Alemã de Tintas de Impressão termina em 31 de dezembro de 2026.',
 porque:'Quem imprime embalagem de alimento com destino à Europa tem nesse fim de ano um bom momento para conferir com o fornecedor de tinta se a formulação está em dia, e o avanço da tinta à base d\'água reforça a importância de usar o clichê certo para cada sistema de tinta.',
 fonte:'Pulpapernews', url:'https://www.pulpapernews.com/20261202/18447/printing-inks-maket-undergoing-major-shift'
},
{
 data:'2026-12-01', tema:'sustentabilidade', img:'img/radar/2026-12-01-holanda-deposito.jpg',
 titulo:'Holanda vai incluir garrafas de suco e laticínios no sistema de depósito',
 resumo:'A Verpact, gestora do sistema de depósito e retorno da Holanda, vai estender a cobrança de depósito às garrafas plásticas de suco e de laticínios, com início previsto para 1º de janeiro de 2028 e implantação gradual ao longo de 2027. A mudança deve somar cerca de 200 milhões de embalagens por ano às aproximadamente 4,5 bilhões que já fazem parte do sistema.',
 porque:'Embalagem que entra em sistema de depósito em geral passa a exigir marcação específica no rótulo, então esse tipo de regra acaba chegando na arte e no clichê de quem imprime para essas marcas.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/the-netherlands-introduces-juice-and-dairy-bottles-to-deposit-return-scheme/'
},
{
 data:'2026-12-01', tema:'sustentabilidade', img:'img/radar/2026-12-01-calendario-advento.jpg',
 titulo:'Calendário do Advento da Cadbury muda para facilitar a reciclagem',
 resumo:'A Mondelēz redesenhou o lacre e otimizou o alumínio do calendário do Advento Cadbury de 90 g, para que o papelão, a folha e a bandeja plástica sejam separados com mais facilidade e possam ir para a reciclagem. As instruções de separação vêm impressas no verso da embalagem.',
 porque:'Instrução de descarte impressa virou parte do projeto da embalagem, e esse texto pequeno precisa sair legível na tiragem inteira, o que começa num arquivo bem fechado e num clichê com boa definição de letras finas.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/mondelez-adapts-cadbury-advent-calendar-to-support-recycling/'
},
{
 data:'2026-11-27', tema:'tecnologia', img:'img/radar/2026-11-27-caixa-bolo-papelao.jpg',
 titulo:'Caixa de bolo em papelão ondulado leva prêmios internacionais de flexografia',
 resumo:'Uma caixa de bolo em papelão ondulado, feita pela finlandesa Adara Pakkaus para a Boulangerie Marco, venceu sua categoria e o prêmio principal (Supreme Award) do FlexoTech, em Londres. Antes disso, a mesma peça já tinha levado ouro e Best of Show no prêmio de excelência da FTA, nos Estados Unidos, impressa com lineatura de 62 linhas por centímetro.',
 porque:'Mostra que o ondulado impresso em flexo pode chegar a um nível de detalhe que antes se associava a outros processos, desde que arquivo, clichê e máquina estejam bem acertados.',
 fonte:'packaging journal', url:'https://packaging-journal.de/en/tortenschachtel-made-from-corrugated-cardboard-wins-flexodruck-awards/'
},
{
 data:'2026-11-27', tema:'sustentabilidade', img:'img/radar/2026-11-27-projeto-europeu-ppwr.jpg',
 titulo:'Projeto europeu reúne 11 parceiros para criar embalagens alinhadas ao PPWR',
 resumo:'O projeto SABOR, com apoio da União Europeia, junta 11 organizações da Holanda, Espanha e Suécia para desenvolver embalagens de alimentos com material reciclado, incluindo filmes flexíveis de PEAD reciclado, PP reciclado e estruturas multicamada à base de fibra. O trabalho vai até dezembro de 2028 e prevê também um sistema de rastreabilidade que liga cada embalagem a um registro digital por meio de identificadores impressos.',
 porque:'Filme reciclado e códigos impressos para rastreio são duas coisas que mexem direto na impressão, porque o substrato muda o comportamento da tinta e o código precisa sair legível em qualquer tiragem.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/partners-aims-to-develop-ppwr-ready-packaging-in-new-eu-backed-project/'
},
{
 data:'2026-11-27', tema:'setor', img:'img/radar/2026-11-27-regras-2027.jpg',
 titulo:'As regras de embalagem que pesam em 2027',
 resumo:'Um levantamento da Packaging Gateway reúne as normas que devem orientar o setor no próximo ano. O regulamento europeu de embalagens (PPWR) já vale desde 12 de agosto de 2026, junto com os limites de PFAS para embalagens em contato com alimentos, e nos Estados Unidos sete estados já têm leis de responsabilidade estendida do produtor para embalagens.',
 porque:'Quem exporta, ou fornece para marcas que exportam, vai sentir essas exigências na escolha de materiais e tintas, e quanto antes isso entrar na conversa com o cliente, menos retrabalho lá na frente.',
 fonte:'Packaging Gateway', url:'https://www.packaging-gateway.com/features/the-packaging-regulations-that-matter-in-2027/'
},
{
 data:'2026-11-26', tema:'mercado', img:'img/radar/2026-11-26-graficas-nordeste.jpg',
 titulo:'Gráficas do Nordeste apostam em embalagens, rótulos e flexografia',
 resumo:'Reportagem sobre a indústria gráfica do Rio Grande do Norte mostra empresas diversificando a produção e destaca o crescimento de embalagens, rótulos, etiquetas e flexografia na região, especialmente em Pernambuco e no Ceará. Um dos desafios citados é o de clientes que chegam com artes criadas em aplicativos de IA que nem sempre estão prontas para impressão.',
 porque:'Arquivo bonito na tela não é arquivo pronto para clichê. A conferência na pré-impressão continua sendo o que evita retrabalho na máquina.',
 fonte:'Tribuna do Norte', url:'https://tribunadonorte.com.br/economia/industria-grafica-do-rn-amplia-sua-atuacao-e-investe-em-novos-mercados'
},
{
 data:'2026-11-26', tema:'sustentabilidade', img:'img/radar/2026-11-26-henkel-wwf-circular.jpg',
 titulo:'Henkel e WWF Alemanha firmam parceria pela economia circular das embalagens',
 resumo:'A fabricante de adesivos e revestimentos Henkel e a WWF Alemanha anunciaram uma parceria de longo prazo para avançar na economia circular das embalagens.',
 porque:'Adesivos e revestimentos influenciam diretamente se uma embalagem flexível pode ou não ser reciclada. Mudanças na estrutura do material podem mudar também tintas, branco e verniz na impressão.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/henkel-and-wwf-germany-partner-to-advance-packaging-circularity/'
},
{
 data:'2026-11-24', tema:'tecnologia', img:'img/radar/2026-11-24-comexi-laminadora.jpg',
 titulo:'Comexi instala laminadora sem solvente em convertedora belga',
 resumo:'A Flexprinter, impressora de embalagens flexíveis da Bélgica, instalou uma laminadora sem solvente da Comexi. Até então a empresa laminava em linha nas próprias impressoras, e o novo equipamento permite trabalhar estruturas duplex e triplex com filmes finos, além de substratos mais grossos e combinações de papel e filme.',
 porque:'Separar impressão e laminação libera a impressora para rodar mais. Quem imprime filme para laminar precisa de clichê e arquivo pensados para impressão no verso.',
 fonte:'Print Industry News', url:'https://www.printindustry.news/story/53065/spotlight-on-key-investments-in-the-printing-industry-week-of-november-24-2026'
},
{
 data:'2026-11-23', tema:'tecnologia', img:'img/radar/2026-11-23-bw-converting.jpg',
 titulo:'BW Converting compra fabricante italiana de impressoras flexográficas',
 resumo:'A BW Converting adquiriu a Expert Srl, fabricante de impressoras flexográficas com sede perto de Verona, na Itália. Com a compra, o portfólio passa a incluir impressoras de tambor central e de cores sobrepostas para embalagens flexíveis, e a Expert ganha acesso a uma rede global de vendas e assistência.',
 porque:'Mais opções de impressoras de tambor central no mercado significam mais convertedoras investindo em flexografia de banda larga, o que pede clichês preparados para alta velocidade.',
 fonte:'Packaging & Labelling', url:'https://www.packaging-labelling.com/pressreleases/bw-converting-expands-flexographic-press-portfolio-with-acquisition'
},
{
 data:'2026-11-19', tema:'setor', img:'img/radar/2026-11-19-abigraf.jpg',
 titulo:'Presidente da Abigraf assume a Confederação Latino-Americana da Indústria Gráfica',
 resumo:'Julião Flaves Gaúna, presidente da Abigraf Nacional, foi eleito para comandar a Conlatingraf e se torna o terceiro brasileiro a ocupar o cargo.',
 porque:'Um brasileiro à frente da entidade latino-americana dá mais voz à indústria gráfica do país nas discussões do setor na região.',
 fonte:'Abigraf', url:'https://abigraf.org.br/abigraf-marca-presenca-na-flexo-labels-expo-2026-maior-evento-dos-setores-de-flexografia-rotulos-e-embalagens-da-america-latina/'
},
{
 data:'2026-11-18', tema:'sustentabilidade', img:'img/radar/2026-11-18-rotulo-ecodesign.jpg',
 titulo:'União Europeia apresenta modelo de rótulo para as novas regras de ecodesign',
 resumo:'A Comissão Europeia divulgou um protótipo com o layout comum de rótulo exigido pelo regulamento de ecodesign do bloco.',
 porque:'Regras de rotulagem costumam aumentar a quantidade de informação na embalagem. Mais texto em menos espaço exige clichê com boa definição em letras pequenas.',
 fonte:'Packaging Europe', url:'https://www.packagingeurope.com/sustainable-packaging-summit-2026/'
},
{
 data:'2026-11-12', tema:'cor', img:'img/radar/2026-11-12-perfis-icc.jpg',
 titulo:'Acordo amplia oferta de perfis ICC para flexografia',
 resumo:'A Hybrid Software e a Toyo Ink assinaram, em 12 de novembro, um acordo mundial de distribuição de perfis ICC.',
 porque:'Perfis de cor confiáveis ajudam a prova e o impresso a conversarem, e reduzem o tempo de acerto de cor na máquina.',
 fonte:'Flexo In Foco', url:'https://flexoinfoco.com.br/bolg-desafios-impressao-flexografica/'
},
{
 data:'2026-11-11', tema:'sustentabilidade', img:'img/radar/2026-11-11-reciclagem-18.jpg',
 titulo:'Só 18% das embalagens plásticas são recicladas em 50 mercados, aponta levantamento',
 resumo:'Dados do Packaging Data Hub indicam que apenas 18% das embalagens plásticas são recicladas no conjunto de 50 mercados analisados.',
 porque:'A pressão por embalagens mais recicláveis tende a crescer, com estruturas monomaterial e menos camadas. Isso muda substratos e o comportamento da tinta na impressão.',
 fonte:'Packaging News', url:'https://www.packagingnews.co.uk/news/environment'
}
];

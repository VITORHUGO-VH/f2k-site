/* Artigos do blog F2K. Textos iniciais para revisão da F2K antes de publicar. */
window.F2K_CATS = [
 {id:'cliche', nome:'Clichê'},
 {id:'impressao', nome:'Impressão'},
 {id:'cor', nome:'Cor e arquivo'},
 {id:'noticias', nome:'Notícias F2K'}
];
window.F2K_POSTS = [
{
 slug:'o-cliche-encolhe', cat:'cliche', img:'img/blog-maquina.jpg', min:4, destaque:true,
 titulo:'Por que o clichê encolhe de propósito',
 resumo:'Quando o clichê é curvado no cilindro, a imagem estica. Entenda a distorção e por que a arte precisa ser encolhida antes da gravação.',
 corpo:`
<p class="lead">Quem recebe o arquivo de volta da clicheria às vezes estranha: a arte parece um pouco mais curta do que foi enviada. Isso não é erro, é uma compensação calculada para que o impresso saia exatamente do tamanho certo.</p>
<h2>O que acontece quando o clichê é montado</h2>
<p>O clichê é gravado plano, mas na máquina ele trabalha curvado em volta de um cilindro ou de uma camisa (sleeve). Ao fazer essa curva, a face do clichê, que é onde fica a imagem, fica do lado de fora e estica um pouco no sentido de giro. A base fica por dentro e praticamente não muda.</p>
<p>Resultado: se a arte fosse gravada com o tamanho original, ela sairia mais longa no impresso. Em um rótulo, isso pode significar um texto que não fecha na faca, um registro que não bate ou um código de barras fora da medida.</p>
<h2>Como a distorção é calculada</h2>
<p>A conta parte de dois dados: a espessura do clichê e o perímetro da repetição na máquina. Primeiro se calcula um fator, chamado de K, que é <b>2π multiplicado pela espessura do clichê menos a espessura da base</b>. Depois, a distorção em porcentagem é esse K dividido pelo perímetro de repetição.</p>
<p>Por isso, quanto mais grosso o clichê e menor o cilindro, maior a distorção. Um clichê fino em um cilindro grande quase não distorce, enquanto um clichê grosso em um cilindro pequeno precisa de uma compensação bem maior.</p>
<ul>
 <li>A compensação é aplicada só no sentido de giro da máquina.</li>
 <li>No sentido transversal a arte continua do tamanho original.</li>
 <li>A fita dupla-face não entra na conta, porque fica por baixo do clichê.</li>
</ul>
<h2>Quem faz essa compensação</h2>
<p>Na F2K, a distorção é conferida em todos os arquivos antes da gravação, usando os dados da máquina de cada cliente. Se você quiser ter uma ideia do valor antes de enviar, use a <a href="index.html#calculadora">calculadora de distorção</a> aqui do site.</p>
<p>O mais importante é informar corretamente o número de dentes da engrenagem ou o perímetro do cilindro. Com esse dado certo, a arte encolhe na medida e o impresso sai do tamanho que foi aprovado.</p>`
},
{
 slug:'gravado-ao-contrario', cat:'cliche', img:'img/blog-antiga.jpg', min:3,
 titulo:'Por que o clichê é gravado ao contrário',
 resumo:'Assim como um carimbo, o clichê tem a imagem espelhada. Veja por que isso é necessário na flexografia.',
 corpo:`
<p class="lead">Se você já segurou um clichê na mão, deve ter reparado que os textos aparecem invertidos, como num espelho. Isso tem uma explicação simples e vem do jeito que a flexografia imprime.</p>
<h2>A flexografia imprime por contato direto</h2>
<p>Na flexografia, o clichê recebe a tinta do anilox e encosta direto no material, seja papel, filme ou cartão. As áreas em relevo são as que transferem a tinta, exatamente como acontece com um carimbo.</p>
<p>Quando um carimbo toca o papel, a imagem sai invertida em relação ao que está gravado nele. Por isso o carimbo é feito ao contrário, para que a impressão saia na leitura correta. Com o clichê é a mesma lógica.</p>
<h2>E na impressão de filme transparente?</h2>
<p>Aqui entra um detalhe que confunde muita gente. Em algumas embalagens flexíveis a impressão é feita no verso do filme, a chamada impressão interna ou reversa, para que a tinta fique protegida entre as camadas da laminação. Nesse caso, a arte é vista através do filme, e a orientação da gravação muda.</p>
<ul>
 <li>Impressão externa (frente): clichê espelhado, impresso na leitura correta.</li>
 <li>Impressão interna (verso do filme): a leitura correta aparece do outro lado do material.</li>
 <li>Por isso é fundamental informar à clicheria em qual face o material será impresso.</li>
</ul>
<h2>Na prática</h2>
<p>Você não precisa espelhar nada no seu arquivo. Envie a arte na leitura normal e informe o tipo de impressão. A equipe de pré-impressão prepara a orientação certa antes de gravar.</p>`
},
{
 slug:'espessura-do-cliche', cat:'cliche', img:'img/blog-rotulos.jpg', min:4,
 titulo:'Qual espessura de clichê usar?',
 resumo:'A espessura muda pressão, ganho de ponto e definição. Saiba o que considerar antes de escolher.',
 corpo:`
<p class="lead">A espessura do clichê não é um detalhe. Ela é definida pela máquina e influencia diretamente a pressão de impressão, o ganho de ponto e o nível de detalhe que a impressão consegue reproduzir.</p>
<h2>Quem define a espessura é a máquina</h2>
<p>Cada impressora é projetada para trabalhar com uma altura total de montagem, que soma o clichê e a fita dupla-face. Por isso, o primeiro passo é sempre saber qual espessura o equipamento pede. Trocar a espessura sem ajustar o resto da montagem costuma dar problema de pressão.</p>
<h2>Clichês finos e clichês grossos</h2>
<p>De forma geral, clichês mais finos, como os de 1,14 mm, são muito usados em rótulos, etiquetas e embalagens flexíveis, onde a busca é por detalhe, textos pequenos e degradês suaves. Eles distorcem menos quando curvados e ajudam a controlar o ganho de ponto.</p>
<p>Clichês mais grossos aparecem em aplicações que trabalham com materiais mais irregulares, como o papelão ondulado, porque absorvem melhor as variações da superfície.</p>
<ul>
 <li>Mais fino: mais definição e menor distorção.</li>
 <li>Mais grosso: mais tolerância a superfícies irregulares.</li>
 <li>A dureza do polímero e a fita dupla-face também mudam o resultado.</li>
</ul>
<h2>A combinação é o que conta</h2>
<p>Espessura, dureza do clichê e tipo de fita trabalham juntos. Uma fita mais macia ajuda nas áreas de retícula, enquanto uma fita mais firme favorece chapados. Se você está em dúvida, a equipe da F2K pode indicar a combinação mais adequada para o seu equipamento e o seu substrato.</p>`
},
{
 slug:'banda-estreita-ou-larga', cat:'impressao', img:'img/blog-selagem.jpg', min:4,
 titulo:'Banda estreita ou banda larga: qual a diferença?',
 resumo:'Os termos falam da largura do material na máquina, mas mudam também o tipo de produto e de clichê.',
 corpo:`
<p class="lead">Banda estreita e banda larga são termos que aparecem o tempo todo na flexografia. Eles se referem à largura da bobina que passa pela impressora, e essa diferença acaba definindo o tipo de produto que cada máquina imprime.</p>
<h2>Banda estreita</h2>
<p>São máquinas que trabalham com bobinas mais estreitas, em geral até por volta de 16 polegadas, algo perto de 40 centímetros. É o território dos rótulos autoadesivos, das etiquetas e de embalagens menores, onde o consumidor olha de perto e espera muito detalhe.</p>
<p>Nesse tipo de impressão, os clichês costumam trabalhar com lineaturas mais altas e textos bem pequenos, como tabela nutricional e informações de lote.</p>
<h2>Banda larga</h2>
<p>Aqui as bobinas são bem mais largas, muitas vezes passando de um metro. São as máquinas das embalagens flexíveis, como sacos de arroz, ração, café e filmes para alimentos, higiene e limpeza. A prioridade costuma ser velocidade, tiragens longas e chapados firmes.</p>
<ul>
 <li>Banda estreita: rótulos, etiquetas e embalagens pequenas.</li>
 <li>Banda larga: embalagens flexíveis e tiragens grandes.</li>
 <li>Entre as duas existe ainda a chamada banda média.</li>
</ul>
<h2>E o clichê muda?</h2>
<p>Muda bastante. Espessura, lineatura, tipo de ponto e até a forma de montagem são escolhidos conforme a máquina. Por isso, quando você enviar um arquivo para a F2K, conte em qual equipamento ele vai rodar. Esse dado faz toda a diferença no resultado.</p>`
},
{
 slug:'registro-fora-do-lugar', cat:'impressao', img:'img/blog-operador.jpg', min:4,
 titulo:'Por que o registro sai do lugar?',
 resumo:'Cores desencontradas têm causas conhecidas. Veja as mais comuns, da montagem do clichê ao arquivo.',
 corpo:`
<p class="lead">Registro é o encaixe perfeito entre as cores. Quando ele sai do lugar, aparecem filetes brancos, contornos duplicados e textos borrados. A boa notícia é que as causas costumam ser conhecidas e, na maioria das vezes, evitáveis.</p>
<h2>1. Montagem do clichê</h2>
<p>Se o clichê é colado alguns décimos de milímetro fora da posição, a cor inteira sai deslocada. Marcas de registro bem posicionadas e uma montadora de clichês ajudam a acertar essa etapa antes de a máquina começar a rodar.</p>
<h2>2. Distorção não aplicada</h2>
<p>Quando a arte não recebe a compensação de distorção correta, ela sai mais longa do que deveria no sentido de giro. Às vezes o erro aparece só em uma cor, quando os clichês foram gravados com espessuras diferentes.</p>
<h2>3. Material e tensão</h2>
<p>Filmes finos esticam com mais facilidade. Se a tensão da bobina varia durante a impressão, o material se movimenta entre uma estação de cor e outra e o registro oscila.</p>
<h2>4. Arquivo sem trapping</h2>
<p>Nenhuma máquina é perfeita. O trapping é uma pequena sobreposição entre as cores que esconde variações mínimas de registro. Sem ele, qualquer movimento vira um filete branco.</p>
<ul>
 <li>Confira as marcas de registro na montagem.</li>
 <li>Informe dentes ou perímetro corretos para o cálculo da distorção.</li>
 <li>Peça à pré-impressão para aplicar trapping adequado ao seu processo.</li>
</ul>
<p>Se o problema persiste, vale conversar com a equipe da F2K para analisar o arquivo e a montagem juntos.</p>`
},
{
 slug:'ganho-de-ponto', cat:'impressao', img:'img/blog-tecnicos.jpg', min:4,
 titulo:'Ganho de ponto tem solução?',
 resumo:'O ponto sempre cresce na flexografia. O segredo está em medir esse ganho e compensar no arquivo.',
 corpo:`
<p class="lead">Ganho de ponto é quando o ponto de retícula sai maior no impresso do que estava no arquivo. Na flexografia ele sempre existe, porque o clichê é flexível e é pressionado contra o material. O que dá para fazer é controlar e compensar.</p>
<h2>De onde vem o ganho de ponto</h2>
<p>Ele aparece pela soma de vários fatores: a pressão entre clichê e material, o volume de tinta que o anilox entrega, a viscosidade da tinta, a absorção do substrato e até a dureza da fita dupla-face.</p>
<p>O efeito mais visível acontece nos tons médios e nas altas luzes. Uma foto pode ficar escura e pesada, e um degradê suave pode terminar com um corte brusco.</p>
<h2>Como compensar</h2>
<p>O caminho mais seguro é medir. Imprime-se um teste com escalas de retícula na máquina do cliente, mede-se o quanto cada tom cresceu e cria-se uma curva de compensação. Essa curva é aplicada no arquivo antes da gravação, diminuindo os pontos na medida certa para que o resultado final fique próximo do esperado.</p>
<ul>
 <li>Mantenha a pressão de impressão no mínimo necessário.</li>
 <li>Use o anilox adequado à lineatura do clichê.</li>
 <li>Trabalhe com curvas feitas para a sua máquina, e não com curvas genéricas.</li>
</ul>
<h2>Tecnologia de ponto também ajuda</h2>
<p>Pontos com o topo plano e retículas desenvolvidas para flexografia costumam ser mais estáveis durante a tiragem. Converse com a F2K para saber quais opções combinam com o seu equipamento.</p>`
},
{
 slug:'gama-expandida', cat:'cor', img:'img/blog-garrafas.jpg', min:4,
 titulo:'Gama expandida: cores especiais com tintas fixas',
 resumo:'Imprimir com um conjunto fixo de cores reduz troca de tinta e setup. Veja como funciona e quando vale a pena.',
 corpo:`
<p class="lead">Na impressão tradicional, cada cor especial de uma marca pede uma tinta própria. Isso significa lavar a máquina, trocar tinteiros e manter um estoque grande de cores. A gama expandida propõe outro caminho.</p>
<h2>Como funciona</h2>
<p>Em vez de uma tinta para cada cor especial, a máquina trabalha com um conjunto fixo, normalmente as quatro cores de processo mais laranja, verde e violeta. Com essas sete cores combinadas, é possível reproduzir boa parte das cores especiais usadas nas embalagens.</p>
<p>Para isso dar certo, o processo precisa estar muito bem controlado: a máquina é caracterizada, as cores são medidas e o arquivo é separado com base nesses dados.</p>
<h2>Vantagens</h2>
<ul>
 <li>Menos troca de tinta entre um trabalho e outro.</li>
 <li>Setup mais rápido e menos desperdício de material.</li>
 <li>Possibilidade de juntar trabalhos diferentes na mesma tiragem.</li>
 <li>Estoque de tintas menor.</li>
</ul>
<h2>Limites</h2>
<p>Nem toda cor especial pode ser reproduzida com as tintas fixas. Algumas, como metálicos, fluorescentes e cores muito saturadas, continuam pedindo tinta própria. A análise de cada marca mostra o que pode migrar para a gama expandida e o que deve continuar como cor especial.</p>
<p>Quer saber se as suas embalagens podem se beneficiar? Fale com a equipe da F2K.</p>`
},
{
 slug:'checklist-do-arquivo', cat:'cor', img:'img/blog-pouch.jpg', min:3,
 titulo:'O que conferir antes de enviar o arquivo para clichê',
 resumo:'Um arquivo completo chega mais rápido na gravação. Confira os itens que fazem diferença.',
 corpo:`
<p class="lead">Boa parte do tempo da pré-impressão é gasto resolvendo detalhes que poderiam vir prontos no arquivo. Com alguns cuidados, o seu trabalho passa mais rápido pela conferência e chega antes na máquina.</p>
<h2>Textos e imagens</h2>
<ul>
 <li>Textos convertidos em curvas ou fontes enviadas junto.</li>
 <li>Imagens em 300 dpi no tamanho final de impressão.</li>
 <li>Textos e fios respeitando os tamanhos mínimos do seu substrato.</li>
</ul>
<h2>Cores</h2>
<ul>
 <li>Cores especiais nomeadas com a referência correta.</li>
 <li>Branco e verniz separados em camadas ou cores próprias.</li>
 <li>Nada de cores especiais duplicadas com nomes diferentes.</li>
</ul>
<h2>Estrutura do arquivo</h2>
<ul>
 <li>Sangria aplicada e faca de corte em camada separada.</li>
 <li>Código de barras no tamanho certo para o leitor.</li>
 <li>PDF de referência aprovado pelo cliente final.</li>
</ul>
<p>Para facilitar, a página inicial do site tem um <a href="index.html#envio">checklist interativo</a> para você marcar o que o arquivo já tem. O que faltar, a equipe da F2K ajusta na conferência.</p>`
},
{
 slug:'agora-somos-f2k', cat:'noticias', img:'img/blog-equipe.jpg', min:2,
 titulo:'Fotogravura 2000 agora é F2K',
 resumo:'Depois de mais de três décadas, a empresa ganha uma marca nova, com a mesma equipe e o mesmo cuidado.',
 corpo:`
<p class="lead">A Fotogravura 2000 começou em 1990 gravando clichês para a indústria de embalagem. Agora a empresa passa a se chamar F2K, com uma identidade visual que conta a sua própria história.</p>
<h2>O que significa a nova marca</h2>
<p>O F guarda a origem da Fotogravura. O 2K é o "2000" escrito de forma atual. E os pontos que acompanham o nome representam a retícula, a base de toda impressão flexográfica. O ponto verde marca onde tudo começou.</p>
<h2>O que continua igual</h2>
<p>A equipe, os contatos e o atendimento seguem os mesmos. Quem já trabalha com a gente continua falando com as mesmas pessoas, com a mesma atenção a cada arquivo.</p>
<p>A assinatura da marca resume o que buscamos entregar todos os dias: <b>A Clicheria Inteligente</b>, com pré-impressão de alta precisão para flexografia.</p>`
}
];

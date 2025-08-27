const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Como a implementação de um salário mínimo para caminhoneiros impactaria a desigualdade no setor?",
        alternativas: [
            "positiva : Os caminhoneiros teriam uma renda mais estável e justa, melhorando sua qualidade de vida.",
            "Negativa: Algumas pequenas empresas poderiam enfrentar dificuldades financeiras para pagar um salário fixo, o que poderia levar a cortes de empregos ou falências."
        ]
    },
    {
        enunciado: "A regulamentação de horários de trabalho mais rígidos reduziria a desigualdade entre os caminhoneiros?",
        alternativas: [
            "Positiva: Melhoraria as condições de trabalho, proporcionando descanso adequado e, consequentemente, maior segurança nas estradas.",
            "Negativa: Aumentaria os custos operacionais para empresas de transporte, que poderiam repassar esses custos aos caminhoneiros autônomos ou até reduzir a quantidade de trabalho disponível."
        ]
    },
     {
        enunciado: "Se a sociedade valorizasse mais o trabalho dos caminhoneiros autônomos, isso reduziria o desrespeito que eles enfrentam?",
        alternativas: [
            "Positiva: Maior reconhecimento do trabalho essencial dos caminhoneiros autônomos poderia resultar em mais respeito e melhores condições de trabalho.",
            "Negativa: O aumento do reconhecimento social poderia não se traduzir em mudanças práticas, como melhores salários ou condições de trabalho, deixando o desrespeito emocional intocado."
        ]
    },
    {
        enunciado: "O que aconteceria se a sociedade começasse a ver os caminhoneiros autônomos como profissionais essenciais, assim como médicos ou professores?",
        alternativas: [
            "Positiva: Isso poderia gerar mais valorização do seu trabalho, com campanhas públicas e políticas de apoio, como benefícios sociais e redução de impostos.",
            "Negativa: Poderia criar uma falsa expectativa sobre a realidade do trabalho autônomo, levando a um aumento de pressão sem o devido suporte estrutural."
        ]
    },
    {
        enunciado: "A sociedade, ao entender melhor a vulnerabilidade dos caminhoneiros autônomos em relação a acidentes e condições de trabalho, poderia mudar sua atitude de desrespeito?",
        alternativas: [
            "Positiva: Com maior conscientização, poderia haver mais apoio em iniciativas que garantam a segurança nas estradas e um ambiente de trabalho mais digno para os caminhoneiros.",
            "Negativa: A conscientização poderia ser temporária ou limitada a grupos de interesse, sem resultar em mudanças significativas na cultura de desrespeito que os caminhoneiros enfrentam no dia a dia."
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.lengt){
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for (const alternativa of perguntaAtual.alternativas){
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
} 
mostraPergunta();

function respostaSelecionada(opcaoSelecionada){
   const afirmacoes = opcaoSelecionada.afirmacoes;
   historiaFinal = afirmacoes;
   historiaFinal += afirmacoes + "";
   atual++;
   mostraPergunta();
}

function mostraResultado(){
    caixaPerguntas.textContent = "";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}
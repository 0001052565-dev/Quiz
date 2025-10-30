/*
    quizData: array de objetos que descrevem cada pergunta do quiz.
    Cada objeto tem:
        - question: string com o enunciado
        - choices: array de strings com as opções (ordem A, B, C, ...)
        - correct: índice (0-based) que indica a opção correta dentro de choices
*/
const quizData = [
    {
        question: "Explique a diferença entre os atributos id e class em HTML.",
        choices: ["O id é usado para identificar um único elemento de forma exclusiva em uma página. O class é usado para agrupar múltiplos elementos que podem compartilhar os mesmos estilos ou comportamento.", " O class é usado para identificar um único elemento de forma exclusiva em uma página. O id é usado para agrupar múltiplos elementos que podem compartilhar os mesmos estilos ou comportamento.", " Ambos são usados para identificar elementos de forma exclusiva em uma página.", " Nenhuma das anteriores."],
        correct: 0
    },
    {
        question: "Qual tag HTML é usada para definir o título de uma página?",
        choices: ["Title", "Head", "Header", "h1"],
        correct: 0
    },
    {
        question: "Qual atributo especifica o caminho (URL) para a imagem?",
        choices: ["href", "src", "alt", "link"],
        correct: 1
    },
    {
        question: "Como você insere uma quebra de linha?",
        choices: ["newline", "break", "lb", "br"],
        correct: 3
    },
    {
        question: "Qual o significado da sigla HTML?",
        choices: ["HighText Markup Language", "Hyper Tabular Markup Language", "HyperText Markup Language", "None of these"],
        correct: 2
    },
    {
        question: "O que significa a sigla CSS?",
        choices: [ "Computer Style Sheets", "Creative Style System","Cascading Style Sheets", "Colorful Style Sheets"],
        correct: 2
    },
    {
        question: "Qual é a forma correta de aplicar um estilo CSS a um elemento HTML diretamente no próprio elemento?",
        choices: ["internal CSS","external CSS","inline CSS","style CSS"],
        correct: 3
    },
    {
        question: "Qual a propriedade CSS usada para controlar o tamanho do texto?",
        choices: ["font-style", "text-size", "font-size", "text-style"],
        correct: 2
    },
    {
        question: "Qual a propriedade CSS usada para alterar a cor de fundo de um elemento?",
        choices: ["background-color","color","bgcolor","background-style"],
        correct: 0
    },
    {
        question: "Qual a propriedade CSS usada para alterar a cor do texto de um elemento?",
        choices: ["text-color","font-color","color","text-style"],
        correct: 2
    },
    {
        question: "Qual é a forma correta de declarar uma variável que não pode ser reatribuída no JavaScript moderno?",
        choices: ["var nome = joão;", "let nome = joão;", "const nome = joão;", "nome = joão;"],
        correct: 2
    },
    {
        question: "Qual é a diferença entre '=='(igualdade) e '==='(Igualdade estrita)?",
        choices:["(==) compara valores e tipos, enquanto (===) compara apenas valores.","(==) compara apenas valores, enquanto (===) compara valores e tipos.","Não há diferença entre os dois.","(==) é usado para atribuição, enquanto (===) é usado para comparação."],
        correct: 1
    },
    {
        question: "Qual tipo de dado armazena valores verdadeiros ou falsos?",
        choices: ["String","Boolean","Number","Array"],
        correct: 1
    },
    {
        question: "Qual tipo de dado armazena valores de texto?",
        choices: ["String","Boolean","Number","Array"],
        correct: 0
    },
    {
        question: "Como você escreve um comentário de uma única linha em JavaScript?", 
        choices: ["<!-- Comentario -->","// Comentario","/* Comentario */","# Comentario"],
        correct: 1
    }
];

// Estado do quiz
let currentQuestion = 0; // índice da questão atual (0-based)
let score = 0; // pontuação acumulada
let selectedAnswer = undefined; // índice da opção selecionada pelo usuário

// Registro detalhado por questão para mostrar no final
let perQuestionResults = [];

// Configuração do temporizador por questão (em segundos)
const TIMER_SECONDS = 60;
let timer = TIMER_SECONDS; // contador atual em segundos
let timerInterval = null; // handle do setInterval usado pelo timer             
// Duração (ms) do feedback exibido após responder uma pergunta
const FEEDBACK_DURATION = 1000; // 1000ms = 1s, ajuste conforme desejar
// Duração (ms) aplicada quando o tempo da questão se esgota (pode ser maior)
const TIMEUP_DELAY = 2000; // 2000ms = 2s

// Elementos do DOM usados pelo script
const questionElement = document.getElementById("question"); // onde mostrar o enunciado
const choicesElement = document.getElementById("choices"); // container das opções
const submitButton = document.getElementById("submit"); // botão confirmar
const quizElement = document.getElementById("quiz"); // container principal do quiz
const resultsElement = document.getElementById("results"); // container de resultados finais
const scoreElement = document.getElementById("score"); // elemento onde a pontuação final é exibida
const restartButton = document.getElementById("restart"); // botão recomeçar quiz

/*
  loadQuestion: carrega a questão atual do array quizData e renderiza as opções.
  - Atualiza o contador de questões e a exibição da pontuação.
  - Limpa o feedback anterior.
  - Cria dinamicamente elementos para cada opção usando textContent (seguro contra tags HTML nas strings).
  - Reinicia o temporizador para a questão.
*/
function loadQuestion() {
    const currentQuizData = quizData[currentQuestion];

    // mostrar enunciado
    questionElement.innerHTML = currentQuizData.question;

    // atualizar status (número da questão e pontuação)
    const qNumber = document.getElementById('q-number');
    const scoreDisplay = document.getElementById('score-display');
    if (qNumber) qNumber.textContent = `Questão ${currentQuestion + 1} / ${quizData.length}`;
    if (scoreDisplay) scoreDisplay.textContent = `Pontuação: ${score}`;

    // reset do feedback visível (esconder mensagem anterior)
    const feedbackEl = document.getElementById('feedback');
    if (feedbackEl) { feedbackEl.classList.add('hide'); feedbackEl.textContent = ''; }

    // limpar opções anteriores do DOM
    choicesElement.innerHTML = "";

    // criar cada opção: prefixo (A, B, C...) + texto da opção
    currentQuizData.choices.forEach((choice, index) => {
        // cria o elemento pai que envolverá prefixo + texto
        const choiceContainer = document.createElement("div");
        choiceContainer.classList.add("choice-container");

        // prefixo (A, B, C...)
        const prefix = document.createElement("div");
        prefix.className = "choice-prefix";
        prefix.textContent = String.fromCharCode(65 + index); // 65 = 'A' em ASCII

        // texto da opção: usar textContent para não interpretar "<" como HTML
        const textDiv = document.createElement("div");
        textDiv.className = "choice-text";
        textDiv.textContent = choice;

        // anexar prefixo e texto ao container da opção
        choiceContainer.appendChild(prefix); // insere o prefixo como filho
        choiceContainer.appendChild(textDiv); // insere o texto como filho

        // adicionar evento de clique: chama selectChoice passando o índice desta opção
        choiceContainer.addEventListener("click", () => selectChoice(index));

        // adicionar a opção completa ao container principal de escolhas
        choicesElement.appendChild(choiceContainer);
    });

    // limpar seleção prévia
    selectedAnswer = undefined;

    // reiniciar temporizador para esta questão
    stopTimer();
    timer = TIMER_SECONDS;
    updateTimerDisplay();
    startTimer();
}

/*
    selectChoice: marca visualmente a opção selecionada e guarda o índice em selectedAnswer.
    - Proteção para evitar exceção se o índice for inválido.
*/
function selectChoice(index) {
        const choices = document.querySelectorAll(".choice-container");
        // proteção: se o índice não existir, ignora
        if (!choices[index]) return;

        // remove classe selected de todas e aplica à selecionada
        choices.forEach(choice => choice.classList.remove("selected"));
        choices[index].classList.add("selected");
        selectedAnswer = index;
}

/*
  showResults: esconde o quiz e exibe a tela de resultados finais.
  - Mostra a pontuação final
  - Preenche a seção de detalhes (por questão) usando perQuestionResults
*/
function showResults() {
    // esconder area do quiz e mostrar resultados
    quizElement.classList.add("hide");
    resultsElement.classList.remove("hide");
    scoreElement.innerText = `${score} de ${quizData.length}`;

    // preencher detalhes por questão (perQuestionResults foi preenchido ao longo do quiz)
    const details = document.getElementById('details');
    if (details) {
        details.innerHTML = '';
        perQuestionResults.forEach((r, i) => {
            const div = document.createElement('div');
            div.className = 'result-item';

            const qTitle = document.createElement('div');
            qTitle.className = 'q-title';
            qTitle.textContent = `${i+1}. ${r.question}`;

            // sua resposta (se houver) com classe indicando se acertou
            const your = document.createElement('div');
            your.innerHTML = `Sua resposta: <span class="${r.correct? 'right-answer':'wrong-answer'}">${r.chosenText ?? '—'}</span>`;

            // resposta correta
            const correct = document.createElement('div');
            correct.innerHTML = `Resposta certa: <span class="right-answer">${r.correctText}</span>`;

            div.appendChild(qTitle);
            div.appendChild(your);
            div.appendChild(correct);
            details.appendChild(div);
        });
    }
}

/*
  Evento do botão Confirmar Resposta:
  - Se houver uma opção selecionada, para o timer, verifica se está correta,
    aplica destaques visuais, registra o resultado em perQuestionResults e mostra um feedback.
  - Desabilita interações por um breve período e então avança para a próxima pergunta
*/
submitButton.addEventListener("click", () => {
    if (selectedAnswer !== undefined) {
        // parar o temporizador imediatamente
        stopTimer();

        const correctIndex = quizData[currentQuestion].correct;
        const choices = document.querySelectorAll('.choice-container');

        // validar e comparar o índice correto
        let isCorrect = false;
        if (typeof correctIndex === 'number' && correctIndex >= 0 && correctIndex < quizData[currentQuestion].choices.length) {
            if (selectedAnswer === correctIndex) {
                score++; // incrementar pontuação
                isCorrect = true;
            }
        } else {
            // caso os dados estejam incorretos, logamos no console (não quebra o quiz)
            console.warn(`Índice 'correct' inválido na pergunta ${currentQuestion}:`, correctIndex);
        }

        // destacar visualmente a opção correta e (se aplicável) a incorreta escolhida
        choices.forEach((c, idx) => {
            c.classList.remove('selected'); // remover marcação 'selected' visual
            if (idx === correctIndex) c.classList.add('correct'); // marca a opção certa em verde
            if (idx === selectedAnswer && !isCorrect) c.classList.add('incorrect'); // marca em vermelho a escolha errada
        });

        // registrar informações da questão para o relatório final
        perQuestionResults.push({
            question: quizData[currentQuestion].question,
            chosenIndex: selectedAnswer,
            chosenText: quizData[currentQuestion].choices[selectedAnswer],
            correctIndex: correctIndex,
            correctText: quizData[currentQuestion].choices[correctIndex],
            correct: isCorrect,
            timeLeft: timer // tempo restante quando o usuário confirmou
        });

        // mostrar feedback textual breve para o usuário
        const feedbackEl = document.getElementById('feedback');
        if (feedbackEl) {
            feedbackEl.classList.remove('hide');
            feedbackEl.textContent = isCorrect ? 'Correto! ✅' : `Errado. A resposta certa é: ${quizData[currentQuestion].choices[correctIndex]}`;
        }

        // evitar novas interações com as opções enquanto mostramos o feedback
        choicesElement.classList.add('choices-disabled');

        // após um pequeno delay (FEEDBACK_DURATION), limpar estados e avançar
        setTimeout(() => {
            choicesElement.classList.remove('choices-disabled');
            // remover destaques aplicados
            const clean = document.querySelectorAll('.choice-container');
            clean.forEach(c => { c.classList.remove('correct','incorrect'); });

            selectedAnswer = undefined;
            currentQuestion++;
            if (currentQuestion < quizData.length) {
                loadQuestion();
            } else {
                showResults();
            }
        }, FEEDBACK_DURATION);

    } else {
        // alerta simples caso o usuário tente confirmar sem escolher nada
        alert("Por favor, selecione uma resposta!");
    }
});

// timer functions
/* Timer helpers */
function updateTimerDisplay() {
    // atualiza o texto do elemento #timer com formato MM:SS
    const timerEl = document.getElementById('timer');
    if (!timerEl) return;
    const min = String(Math.floor(timer / 60)).padStart(2,'0');
    const sec = String(timer % 60).padStart(2,'0');
    timerEl.textContent = `${min}:${sec}`;
}

function startTimer() {
    // inicia o setInterval que decrementa o timer a cada segundo
    stopTimer();
    timerInterval = setInterval(() => {
        timer--;
        updateTimerDisplay();
        if (timer <= 0) {
            // tempo esgotado: limpar intervalo e tratar o evento
            stopTimer();
            handleTimeUp();
        }
    }, 1000);
}

function stopTimer() {
    // limpa o intervalo do timer, se existir
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function handleTimeUp() {
    // quando o tempo termina, considera a pergunta como errada
    const correctIndex = quizData[currentQuestion].correct;
    const choices = document.querySelectorAll('.choice-container');

    // destacar a opção correta
    choices.forEach((c, idx) => {
        if (idx === correctIndex) c.classList.add('correct');
    });

    // registrar resultado (sem escolha do usuário)
    perQuestionResults.push({
        question: quizData[currentQuestion].question,
        chosenIndex: undefined,
        chosenText: undefined,
        correctIndex: correctIndex,
        correctText: quizData[currentQuestion].choices[correctIndex],
        correct: false,
        timeLeft: 0
    });

    // mostrar feedback informando que o tempo acabou
    const feedbackEl = document.getElementById('feedback');
    if (feedbackEl) {
        feedbackEl.classList.remove('hide');
        feedbackEl.textContent = `Tempo esgotado. A resposta certa é: ${quizData[currentQuestion].choices[correctIndex]}`;
    }

    // desabilitar interações e avançar após pequeno delay (TIMEUP_DELAY)
    choicesElement.classList.add('choices-disabled');
    setTimeout(() => {
        choicesElement.classList.remove('choices-disabled');
        const clean = document.querySelectorAll('.choice-container');
        clean.forEach(c => { c.classList.remove('correct','incorrect'); });
        selectedAnswer = undefined;
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, TIMEUP_DELAY);
}

restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    quizElement.classList.remove("hide");
    resultsElement.classList.add("hide");
    loadQuestion();
});
loadQuestion();
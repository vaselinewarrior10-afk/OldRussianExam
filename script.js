const  buttonStartExam = document.getElementById("buttonStartExam");
const welcomePage = document.getElementById("welcomePage");
const gamePage = document.getElementById("gamePage");
const resultPage = document.getElementById("resultPage");

const numberQuestion = document.querySelector(".numberQuestion");
const questionDescription = document.getElementById("questionDescription");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answersContainer");
const answerInput = document.getElementById("answerInput");

const firstPoints = document.getElementById("firstPoints");
const secondPoints = document.getElementById("Points");
const statusExam = document.getElementById("statusExam");

const buttonPreviousQuestion = document.getElementById("buttonPreviousQuestion");
const buttonNextQuestion = document.getElementById("buttonNextQuestion");
let currentQuestion = 1;

const buttonsNavigations = document.querySelectorAll("#questionNumberContainer button");

const buttonFinishExam = document.getElementById("buttonFinishExam");
const buttonReplay = document.getElementById("replayButton");
const buttonRecap = document.getElementById("recapButton");

const pointsReceived = document.getElementById("pointsReceived");
const rightAnswer = document.getElementById("rightAnswer");
const receivedContainer = document.getElementById("receivedContainer");
const rightAnswerContainer = document.getElementById("rightAnswerContainer")

const boostyButton = document.getElementById("boostyButton");

receivedContainer.style.display = "none";
rightAnswerContainer.style.display = "none";

for(let i = 0; i < buttonsNavigations.length; i++){
    buttonsNavigations[i].addEventListener("click",function(){
        showQuestion(i + 1);
    })
}

let userAnswer = [];
let correctAnswer = [
    {
        answer: "1",
        points: 2
    },
    {
        answer: "135",
        points: 3
    },
    {
        answer: "1",
        points: 4
    },
    {
        answer: "134",
        points: 4
    },
    {
        answer: "5",
        points: 5
    },
    {
        answer: ["третицею","трикраты"],
        points: 5
    },
    {
        answer: "1б2д3в4г5д",
        points: 6
    },
    {
        answer: "4",
        points: 6
    },
    {
        answer: "1",
        points: 7
    },
    {
        answer: "2",
        points: 7
    },
    {
        answer: "3",
        points: 7
    },
    {
        answer: "2",
        points: 8
    },
    {
        answer: "1",
        points: 8
    },
    {
        answer: "2",
        points: 9
    },
    {
        answer: "1234",
        points:9
    },
    {
        answer: "вайбкодингнишевый67редфлаг",
        points: 10
    },
        

];

let score = 0;
let score2 = 0;

let endGame = false;

const question = [
    {
        description: "Прочитайте текст. Какое древнерусское слово пропущено на месте пропуска?",
        text: "В Древней Руси люди выращивали деревья, ухаживали за растениями и создавали красивые места для прогулок. Такие места называли ________.",
        answer: ["Вертоград","Брашно","Чертог","Вежа"]

    },
    {
        description: "Укажите варианты ответов, в которых лексическое значение древнерусского слова указано верно. Запишите номера ответов в порядке возрастания.",
        text: "Выберите правильные варианты:",
        answer: ["ГРИДЬ — княжеский телохранитель, дружинник, воин","ТУЛ — воинское знамя","ЗЕЛИЕ — трава, зелень; лекарство,","УКРОП — душистая пряность, зелень", "ЕНДОВА — широкая медная чаша с носиком."]
    },
    {
        description: "Прочитайте текст, выбери верное толкование.",
        text: "Бирич возгласи о бляди. Баскак извета не отверже, но глобу отложи.",
        answer: ["Обман огласили, разбирательство продолжили без наказания","Обвинение отвергли, но наказание исполнили","Глашатай оправдал властителя перед народом","Наказание отменили из-за признания вины"]
    },
    {
        description: "Укажите варианты ответов, в которых древнерусское слово обозначает ткань или предмет одежды. Запишите номера ответов в порядке возрастания.",
        text: "Выберите правильные варианты:",
        answer: ["БАГРЯНИЦА","ГЛЕЗНО","БЕБРЯНЪ","ВЕРЕТЬЕ","ГЛУМ"]
    },
    {
        description: "В одном из приведённых ниже предложений НЕВЕРНО употреблено выделенное слово. Укажите номер этого предложения.",
        text: "Выберите правильный вариант:",
        answer: ["Конюх поправил БРОЗДО перед выездом князя","Воину пожаловали ГРИВНУ за проявленную храбрость","Охотник заметил ПАРДУСА у опушки леса","За коня купец отдал ПЕНЯЗЬ","Писец открыл ХАРАЛУГ и начал читать княжеский договор"]
    },
    {
        description: "Отредактируйте предложение: исправьте лексическую ошибку, исключив лишнее слово. Выпишите это слово.",
        text: "Древоделъ, присетивший граде, третицею трикраты приходи к рядцу, дабы поведати о създании новых храмов.",
    },
    {
        description: "Установите соответствие между словами современного русского языка и их значениями в древнерусском словаре. Ответ запишите в формате цифра буква (1А2Б3В4Г5В)",
        text: "Воздух Якорь Ладонь Полынь Внук",
        answer: ["Унук","Аер","Длань","Пелынь","Агкира"]
    },
    {
        description: "В одном из вариантов значение древнерусского слова указано НЕВЕРНО. Найдите этот вариант.",
        answer: ["КОРОСТА - гроб","УЙ - дядя по матери","ЛЕХА - гряда, куча","ОБИДЯТИ - обидеть"]
    },
    {
        description: "Укажите номер ряда, в котором во всех трёх словах пропущена буква А.",
        answer: ["Г_ВРАН, З_СПА, Р_МО","В_НО, В_РБИЕ, Д_ННИЦА","Г_СТИТВО, Г_СТЬ, П_НТ","ДР_ГИНЯ, СК_МАХ, Р_СТАТЬ","С_ЛИЦА, Т_МБАН, Д_БЛИЙ"]
    },
    {
        description: "Прочитайте описание. Укажите древнерусское слово, соответствующее данному описанию",
        text: "Князь устроил большой праздник. Среди приглашённых был человек, который развлекал гостей музыкой и пением.",
        answer: ["ВЫЖЛЕЦ","ГУДЕЦ","ПЕСТУН","ЗДАТЕЛЬ","ЕРОДИЙ"]
    },
    {
        description: "Прочитайте описание. Укажите древнерусское слово, соответствующее данному описанию.",
        text: "В летописном описании военного похода упоминается оружие, которое использовали воины для поражения противника на расстоянии. В отличие от меча или топора, его не держали в руках во время удара, а бросали в сторону врага. Как называлось это оружие в Древней Руси?",
        answer: ["ВЕРЕИ","ОРТЪМА","СУЛИЦА","УПОЛОВНЯ","ВЕНО"]
    },
    {
        description: "Прочитайте описание. Выберите древнерусское слово, пропущенное в тексте.",
        text: "После холодной ночи летописец заметил, что трава и ветви деревьев покрылись тонким белым налётом. Он описал это природное явление одним словом: «...».",
        answer: ["СМАГА","СЛАНА","СТУДЕНЕЦ","ВЕРБИЕ","ЗРАК"]
    },
    {
        description: "Укажите правильное значение древнерусского слова ГБЕЖ.",
        answer: ["Сустав, сгиб; поворот, наклон","Небольшой участок земли, предназначенный для посева","Часть деревянной постройки, служащая опорой для крыши","Узкий проход между двумя возвышенностями","Предмет, используемый для измерения расстояния"]
    },
    {
        description: "Укажите правильное значение древнерусского слова ПАЧЕ.",
        answer: ["Вопреки чему-либо, несмотря на препятствия","Более, выше, лучше","Внезапно, неожиданно","Прежде, раньше установленного срока","Почти, едва заметно"]
    },
    {
        description: "Выпишите цифры, на месте которых пишется буква О",
        text: "За деревянным (1)строгом находилась небольшая часовня. На её стене висел (2)браз святого. У входа стоял старец, опираясь на тр(3)сть. Страж у ворот держал (4)слоп, а лекарь собирал ж(5)лды для приготовления отвара",
    },
    {
        description: "Прочитайте описания четырёх трендовых слов 2026 года, изложенные на древнерусский лад. Определите, какие слова или словосочетания скрываются за каждым описанием. В ответ запишите эти слова или словосочетания без пробелов и знаков препинания",
        answer: ["Хытрец глаголом повелевает, а творец по его хотению детель творит. Сам хытрец ремесла творения может и не ведати","Малый спод людей, кои особое дело или предмет паче прочих чтут. Ведомо оно малому кругу, а не всему миру","Два знамения, кои сами по себе мало что значат, но отроки повсюду глаголют их, сопровождая дивным движением рук. Отчего так творят — никому не ведомо","Знамение, являющее залаз. Узревший его должен остерегатися, ибо за сим может последовать беда"]
    }
]

showQuestion(currentQuestion);

buttonStartExam.addEventListener("click",function(){
    gamePage.style.display = "grid";
    welcomePage.style.display = "none";
})

buttonNextQuestion.addEventListener("click",function(){
    if(currentQuestion < question.length ){
        showQuestion(currentQuestion + 1);
    }
})
buttonPreviousQuestion.addEventListener("click",function(){
    if(currentQuestion > 1){
        showQuestion(currentQuestion - 1);
    }
})

function showQuestion(number){

    if(!endGame){
        userAnswer[currentQuestion - 1] = answerInput.value.toLowerCase().replace(/\s/g,"");
    
        buttonsNavigations[currentQuestion -1].style.backgroundColor = "#F2ECDF";
        buttonsNavigations[currentQuestion - 1].style.color = "#292621";
    
        if(userAnswer[currentQuestion -1]){
            buttonsNavigations[currentQuestion -1].style.backgroundColor = "#E3EDDE";
            buttonsNavigations[currentQuestion - 1].style.color = "#406E52";
        }
    }


    currentQuestion = number;

    let pointQuestion = 0;
    if(endGame){
        pointQuestion = correctAnswer[currentQuestion -1].points;
        rightAnswer.textContent = correctAnswer[currentQuestion - 1].answer;
    }

    if(endGame && Array.isArray(correctAnswer[currentQuestion -1].answer) ? correctAnswer[currentQuestion -1].answer.includes(userAnswer[currentQuestion -1]) : userAnswer[currentQuestion -1] === correctAnswer[currentQuestion -1].answer){
        pointsReceived.textContent = correctAnswer[currentQuestion -1].points + " из " + pointQuestion; 
    }
    else if(endGame && !(Array.isArray(correctAnswer[currentQuestion -1].answer) ? correctAnswer[currentQuestion -1].answer.includes(userAnswer[currentQuestion -1]) : userAnswer[currentQuestion -1] === correctAnswer[currentQuestion -1].answer)){
        pointsReceived.textContent = "0 " + " из " + pointQuestion; 
    }

    if(currentQuestion == 1){
        buttonPreviousQuestion.disabled = true;
        buttonPreviousQuestion.style.cursor = "not-allowed";
    }
    else{
        buttonPreviousQuestion.disabled = false;
        buttonPreviousQuestion.style.cursor = "auto"
    }
    if(currentQuestion == 16){
        buttonNextQuestion.disabled = true;
        buttonNextQuestion.style.cursor = "not-allowed";
    }
    else{
        buttonNextQuestion.disabled = false;
        buttonNextQuestion.style.cursor = "auto";
    }

    if(!endGame)
    {
        buttonsNavigations[currentQuestion - 1].style.backgroundColor = "#8C3029";
        buttonsNavigations[currentQuestion - 1].style.color = "#FBF9F2";
    }

    answerInput.value = userAnswer[currentQuestion - 1] || "";


    numberQuestion.textContent = "№" + currentQuestion;
    questionDescription.textContent = question[currentQuestion -1].description;
    questionText.textContent = question[currentQuestion -1].text;

    if(question[currentQuestion - 1].answer){
        answersContainer.innerHTML = `
            <div class="answer"><span>1:</span>${question[currentQuestion -1].answer[0]}</div>
            <div class="answer"><span>2:</span>${question[currentQuestion -1].answer[1]}</div>
            <div class="answer"><span>3:</span>${question[currentQuestion -1].answer[2]}</div>
            <div class="answer"><span>4:</span>${question[currentQuestion -1].answer[3]}</div>
            ${question[currentQuestion -1].answer[4] ? `<div class="answer"><span>5:</span>${question[currentQuestion -1].answer[4]}</div>`:""}
        `;
    }
    else{
        answersContainer.innerHTML = "";
    }
}

buttonFinishExam.addEventListener("click",function(){
    userAnswer[currentQuestion-1] = (answerInput.value).toLowerCase().replace(/\s/g,"");
    finishGame();
    resultPage.style.display = "flex";
    gamePage.style.display = "none";
    
})

function finishGame(){

    receivedContainer.style.display = "block";
    rightAnswerContainer.style.display = "block";

    endGame = true
    answerInput.disabled = true;
    answerInput.style.userSelect = "none";
    answerInput.style.cursor = "not-allowed";
    score = 0;
    score2 = 0;
    
    compareAnswer();

    if(score2 <= 15){
        statusExam.textContent = "Ящер";
    }
    else if(score2 <= 25){
        statusExam.textContent = "Коварный Ящер";
    }
    else if(score2 <= 40){
        statusExam.textContent = "Ящер-мудрец";
    }
    else if(score2 <= 50){
        statusExam.textContent = "Ящер на пути исправления";
    }
    else if(score2 <= 60){
        statusExam.textContent = "Младший Рус";
    }
    else if(score2 <= 70){
        statusExam.textContent = "Рус обыкновенный";
    }
    else if(score2 <= 80){
        statusExam.textContent = "Один из великих Русов";
    }
    else if(score2 <= 90){
        statusExam.textContent = "Величайший Рус";
    }
    else{
        statusExam.textContent = "Бог Русов";
    }

    firstPoints.textContent = "первичных баллов набрано " + score + "/16"
    secondPoints.textContent = score2 + "/100";
}

buttonReplay.addEventListener("click",function(){
    location.reload();
})

buttonRecap.addEventListener("click",function(){

    buttonFinishExam.textContent = "к результатам";
    rightAnswer.style.display = "inline";
    pointsReceived.style.display = "inline";
    showQuestion(currentQuestion);

    for(let i = 0; i < buttonsNavigations.length; i++){
        if(Array.isArray(correctAnswer[i].answer) ? correctAnswer[i].answer.includes(userAnswer[i]) : userAnswer[i] === correctAnswer[i].answer){
            buttonsNavigations[i].style.backgroundColor = "#E3EDDE";
            buttonsNavigations[i].style.color = "#406E52";
        }
        else{
            buttonsNavigations[i].style.backgroundColor = "#EEDDDD";
            buttonsNavigations[i].style.color = "#8C3F3F";
        }
    }

    gamePage.style.display = "grid";
    resultPage.style.display = "none";
})

function compareAnswer(){
    for(let i = 0; i < correctAnswer.length; i++){

        if(Array.isArray(correctAnswer[i].answer)){
            if(correctAnswer[i].answer.includes(userAnswer[i])){
                score++;
                score2 += correctAnswer[i].points;
            }
        }
        else if(userAnswer[i] === correctAnswer[i].answer){
            score++;
            score2 += correctAnswer[i].points;
        }  
    }
}

boostyButton.addEventListener("click", () => {
    window.open("https://boosty.to/amochannel/donate", "_blank");
})


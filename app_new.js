// Telegram WebApp
let tg = window.Telegram?.WebApp;

// App State
const appState = {
    currentChapter: 0,
    answers: [],
    birthday: null,
    calendarAge: 0,
    biologicalAge: 0,
    numerologyType: 0,
    completedChapters: []
};

// Questions (12 глав)
const questions = [
    {
        id: 1,
        title: "Какое твоё утро чаще всего?",
        answers: [
            { text: "Спокойное, лёгкое ☀️", points: 5 },
            { text: "Немного в спешке ⏰", points: 2 },
            { text: "Сразу стресс и усталость 🥱", points: 0 }
        ]
    },
    {
        id: 2,
        title: "Как часто ты полноценно завтракаешь?",
        answers: [
            { text: "Каждый день 🍳", points: 5 },
            { text: "Иногда, 2–3 раза в неделю", points: 2 },
            { text: "Почти никогда", points: 0 }
        ]
    },
    {
        id: 3,
        title: "Сколько энергии в твоём сосуде сейчас?",
        answers: [
            { text: "Полный ✨", points: 5 },
            { text: "Половина 🔆", points: 2 },
            { text: "Почти пуст 🕳", points: 0 }
        ]
    },
    {
        id: 4,
        title: "Делаешь ли ты физические упражнения?",
        answers: [
            { text: "Да, 4–5 раз в неделю и чаще", points: 5 },
            { text: "Иногда, 1–2 раза в неделю", points: 2 },
            { text: "Почти никогда", points: 0 }
        ]
    },
    {
        id: 5,
        title: "Как обычно чувствуешь себя вечером?",
        answers: [
            { text: "Лёгкая и довольная", points: 5 },
            { text: "Немного уставшая", points: 2 },
            { text: "Полностью на нуле", points: 0 }
        ]
    },
    {
        id: 6,
        title: "Что чаще отражает зеркало?",
        answers: [
            { text: "Сияющая кожа ✨", points: 5 },
            { text: "Более-менее норм", points: 2 },
            { text: "Уставшая и тусклая", points: 0 }
        ]
    },
    {
        id: 7,
        title: "Как ты спишь последние недели?",
        answers: [
            { text: "Быстро засыпаю, сплю глубоко", points: 5 },
            { text: "Засыпаю дольше, сон рвётся", points: 2 },
            { text: "Заснуть тяжело, сон поверхностный", points: 0 }
        ]
    },
    {
        id: 8,
        title: "Сколько кофе или сладкого нужно, чтобы включиться?",
        answers: [
            { text: "Не нужно", points: 5 },
            { text: "1–2 чашки", points: 2 },
            { text: "Больше 3 чашек", points: 0 }
        ]
    },
    {
        id: 9,
        title: "Чувствуешь ли ты себя лучше или хуже, чем год назад?",
        answers: [
            { text: "Лучше, энергии больше", points: 5 },
            { text: "Примерно так же", points: 2 },
            { text: "Хуже, энергии меньше", points: 0 }
        ]
    },
    {
        id: 10,
        title: "Как часто ты болеешь простудой?",
        answers: [
            { text: "Почти никогда", points: 5 },
            { text: "1–2 раза в год", points: 2 },
            { text: "Чаще 3 раз в год", points: 0 }
        ]
    },
    {
        id: 11,
        title: "Можешь ли ты сконцентрироваться на задаче дольше часа?",
        answers: [
            { text: "Да, легко", points: 5 },
            { text: "Иногда получается", points: 2 },
            { text: "Нет, сложно", points: 0 }
        ]
    },
    {
        id: 12,
        title: "Как ты оцениваешь свой уровень стресса?",
        answers: [
            { text: "Низкий, справляюсь легко", points: 5 },
            { text: "Средний, бывают трудности", points: 2 },
            { text: "Высокий, часто перегружена", points: 0 }
        ]
    }
];

// Numerology descriptions
const numerologyDescriptions = {
    1: "Ты — лидер и новатор. Твоя энергия направлена на созидание и начинания. Но порой ты берёшь слишком много на себя, что истощает организм. Научись делегировать и отдыхать.",
    2: "Ты — миротворец и дипломат. Ты чувствуешь других людей и часто забываешь о себе. Твоё тело страдает от недостатка внимания к собственным потребностям. Верни фокус на себя.",
    3: "Ты — творец и вдохновитель. Твоя энергия яркая, но нестабильная. Перепады настроения влияют на физическое состояние. Найди баланс между творчеством и рутиной.",
    4: "Ты — строитель и практик. Ты привыкла к системности, но иногда слишком зацикливаешься на работе. Организм устаёт от монотонности. Добавь разнообразия и движения.",
    5: "Ты — путешественник и исследователь. Ты любишь свободу и перемены. Но хаотичный образ жизни может истощать. Создай структуру, которая даст стабильность без скуки.",
    6: "Ты — заботливая и ответственная. Ты всегда помогаешь другим, но забываешь о себе. Твоё тело сигналит: пора позаботиться о своей энергии. Научись говорить 'нет'.",
    7: "Ты — мыслитель и аналитик. Твоя энергия уходит в размышления и тревоги. Психосоматика и бессонница — твои спутники. Освободи разум, чтобы тело могло отдохнуть."
};

// Initialize
function init() {
    if (tg) {
        tg.ready();
        tg.expand();

        if (tg.requestFullscreen) {
            tg.requestFullscreen();
        }

        tg.setHeaderColor('#F7F1E8');
        tg.setBackgroundColor('#F7F1E8');
        tg.enableClosingConfirmation();
    }
}

// Start Journey
function startJourney() {
    const birthdayInput = document.getElementById('birthdayInput');
    const birthday = birthdayInput.value;

    if (!birthday) {
        alert('Пожалуйста, введи дату рождения');
        return;
    }

    appState.birthday = new Date(birthday);
    const today = new Date();
    appState.calendarAge = today.getFullYear() - appState.birthday.getFullYear();

    // Calculate numerology
    const day = appState.birthday.getDate();
    const month = appState.birthday.getMonth() + 1;
    const year = appState.birthday.getFullYear();
    appState.numerologyType = calculateNumerology(day, month, year);

    flipPage('birthday-screen', 'roadmap-screen');
    generateRoadmap();

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

// Generate Roadmap
function generateRoadmap() {
    const container = document.getElementById('chaptersContainer');
    container.innerHTML = '';

    questions.forEach((question, index) => {
        const circle = document.createElement('div');
        circle.className = 'chapter-circle';
        circle.setAttribute('data-title', `Глава ${index + 1}`);
        circle.textContent = index + 1;

        if (appState.completedChapters.includes(index)) {
            circle.classList.add('completed');
        } else if (index > appState.currentChapter && appState.currentChapter < questions.length) {
            circle.classList.add('locked');
        } else {
            circle.onclick = () => openChapter(index);
        }

        container.appendChild(circle);
    });
}

// Open Chapter
function openChapter(index) {
    appState.currentChapter = index;
    const question = questions[index];

    document.getElementById('chapterNum').textContent = `Глава ${index + 1}`;
    document.getElementById('questionText').textContent = question.title;

    const answersList = document.getElementById('answersList');
    answersList.innerHTML = '';

    question.answers.forEach((answer, answerIndex) => {
        const btn = document.createElement('button');
        btn.className = 'answer-option';
        btn.textContent = answer.text;
        btn.onclick = () => selectAnswer(answerIndex);
        answersList.appendChild(btn);
    });

    flipPage('roadmap-screen', 'chapter-screen');

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

// Select Answer
function selectAnswer(answerIndex) {
    const question = questions[appState.currentChapter];
    const answer = question.answers[answerIndex];

    appState.answers.push({
        questionId: question.id,
        answerIndex: answerIndex,
        points: answer.points
    });

    appState.completedChapters.push(appState.currentChapter);

    if (tg) tg.HapticFeedback?.notificationOccurred('success');

    // Check if all chapters completed
    if (appState.completedChapters.length >= questions.length) {
        calculateResults();
        flipPage('chapter-screen', 'bioage-result-screen');
    } else {
        flipPage('chapter-screen', 'roadmap-screen');
        generateRoadmap();
    }
}

// Back to Roadmap
function backToRoadmap() {
    flipPage('chapter-screen', 'roadmap-screen');
}

// Calculate Results
function calculateResults() {
    const totalPoints = appState.answers.reduce((sum, answer) => sum + answer.points, 0);
    appState.biologicalAge = appState.calendarAge + totalPoints;

    document.getElementById('calendarAgeResult').textContent = appState.calendarAge;
    document.getElementById('bioAgeResult').textContent = appState.biologicalAge;

    const diff = appState.biologicalAge - appState.calendarAge;
    let resultText = '';

    if (diff >= 20) {
        resultText = 'Твой организм сильно устал и постарел. Биологический возраст превышает календарный на ' + diff + ' лет. Это значит, что тело работает на износ, энергии почти не осталось.';
    } else if (diff >= 10) {
        resultText = 'Твой организм чувствует усталость. Биологический возраст выше календарного на ' + diff + ' лет. Пора обратить внимание на своё здоровье и энергию.';
    } else if (diff > 0) {
        resultText = 'Твой организм немного устал. Биологический возраст на ' + diff + ' лет больше календарного. Есть запас для улучшения состояния.';
    } else {
        resultText = 'Твой организм в отличном состоянии! Биологический возраст соответствует календарному или даже ниже. Продолжай в том же духе!';
    }

    document.getElementById('bioAgeText').innerHTML = '<p>' + resultText + '</p>';
}

// Show Numerology
function showNumerology() {
    const numType = appState.numerologyType;
    document.getElementById('numerologyNumber').textContent = numType;
    document.getElementById('numerologyText').innerHTML = '<p>' + numerologyDescriptions[numType] + '</p>';

    flipPage('bioage-result-screen', 'numerology-screen');

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

// Show Solution (Sales Page)
function showSolution() {
    flipPage('numerology-screen', 'sales-screen');

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

// Order Ring
function orderRing() {
    if (tg) {
        tg.openLink('https://ishodnyi-kod.com/smartring');
    } else {
        window.open('https://ishodnyi-kod.com/smartring', '_blank');
    }
}

// Flip Page Animation
function flipPage(fromId, toId) {
    const fromPage = document.getElementById(fromId);
    const toPage = document.getElementById(toId);

    fromPage.classList.add('flipping-out');

    setTimeout(() => {
        fromPage.classList.remove('active', 'flipping-out');
        toPage.classList.add('active');
    }, 300);
}

// Calculate Numerology
function calculateNumerology(day, month, year) {
    let sum = day + month + year;

    while (sum > 9) {
        sum = sum.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
    }

    return sum > 7 ? sum - 7 : sum;
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);

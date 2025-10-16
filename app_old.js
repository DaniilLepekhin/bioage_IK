// Telegram WebApp initialization
let tg = window.Telegram?.WebApp;

// App State
const appState = {
    currentQuestion: 0,
    answers: [],
    keysCollected: 0,
    birthday: null,
    calendarAge: 0,
    biologicalAge: 0,
    numerologyType: 0
};

// Questions Data (12 вопросов из концепции)
const questions = [
    {
        id: 1,
        chapter: "Глава 1/12",
        emoji: "☀️",
        title: "Какое твоё утро чаще всего?",
        answers: [
            { text: "Спокойное, лёгкое ☀️", points: 5, hasKey: true },
            { text: "Немного в спешке ⏰", points: 2, hasKey: false },
            { text: "Сразу стресс и усталость 🥱", points: 0, hasKey: false }
        ]
    },
    {
        id: 2,
        chapter: "Глава 2/12",
        emoji: "🍳",
        title: "Как часто ты полноценно завтракаешь (не чай с бутербродом на лету, а полноценный завтрак)?",
        answers: [
            { text: "Каждый день 🍳", points: 5, hasKey: true },
            { text: "Иногда, 2–3 раза в неделю", points: 2, hasKey: false },
            { text: "Почти никогда", points: 0, hasKey: false }
        ]
    },
    {
        id: 3,
        chapter: "Глава 3/12",
        emoji: "✨",
        title: "Сколько энергии в твоём сосуде сейчас?",
        answers: [
            { text: "Полный ✨", points: 5, hasKey: true },
            { text: "Половина 🔆", points: 2, hasKey: false },
            { text: "Почти пуст 🕳", points: 0, hasKey: false }
        ]
    },
    {
        id: 4,
        chapter: "Глава 4/12",
        emoji: "💪",
        title: "Делаешь ли ты физические упражнения (зарядка, спорт, работа в саду)?",
        answers: [
            { text: "Да, 4–5 раз в неделю и чаще", points: 5, hasKey: true },
            { text: "Иногда, 1–2 раза в неделю", points: 2, hasKey: false },
            { text: "Почти никогда", points: 0, hasKey: false }
        ]
    },
    {
        id: 5,
        chapter: "Глава 5/12",
        emoji: "🌙",
        title: "Как обычно чувствуешь себя вечером?",
        answers: [
            { text: "Лёгкая и довольная", points: 5, hasKey: true },
            { text: "Немного уставшая", points: 2, hasKey: false },
            { text: "Полностью на нуле", points: 0, hasKey: false }
        ]
    },
    {
        id: 6,
        chapter: "Глава 6/12",
        emoji: "✨",
        title: "Что чаще отражает зеркало?",
        answers: [
            { text: "Сияющая кожа ✨", points: 5, hasKey: true },
            { text: "Более-менее норм", points: 2, hasKey: false },
            { text: "Уставшая и тусклая", points: 0, hasKey: false }
        ]
    },
    {
        id: 7,
        chapter: "Глава 7/12",
        emoji: "😴",
        title: "Как ты спишь последние недели?",
        answers: [
            { text: "Быстро засыпаю, сплю глубоко", points: 5, hasKey: true },
            { text: "Засыпаю дольше, сон рвётся", points: 2, hasKey: false },
            { text: "Заснуть тяжело, сон поверхностный", points: 0, hasKey: false }
        ]
    },
    {
        id: 8,
        chapter: "Глава 8/12",
        emoji: "☕",
        title: "Сколько кофе или сладкого нужно, чтобы включиться?",
        answers: [
            { text: "Не нужно", points: 5, hasKey: true },
            { text: "1 чашка/немного сладкого", points: 2, hasKey: false },
            { text: "Много, каждый день", points: 0, hasKey: false }
        ]
    },
    {
        id: 9,
        chapter: "Глава 9/12",
        emoji: "😊",
        title: "Какое твоё настроение чаще?",
        answers: [
            { text: "Стабильное, радостное", points: 5, hasKey: true },
            { text: "Скачет", points: 2, hasKey: false },
            { text: "Раздражение или тревога", points: 0, hasKey: false }
        ]
    },
    {
        id: 10,
        chapter: "Глава 10/12",
        emoji: "💧",
        title: "Сколько воды ты пьёшь в сутки (не считая чая, кофе, сладких напитков)?",
        answers: [
            { text: "1,5–2 литра 💧", points: 5, hasKey: true },
            { text: "Около 1 литра", points: 2, hasKey: false },
            { text: "Меньше 0,5 литра", points: 0, hasKey: false }
        ]
    },
    {
        id: 11,
        chapter: "Глава 11/12",
        emoji: "👥",
        title: "Как часто соглашаешься на встречи?",
        answers: [
            { text: "Всегда иду", points: 5, hasKey: true },
            { text: "Иногда хватает сил", points: 2, hasKey: false },
            { text: "Чаще отказываюсь", points: 0, hasKey: false }
        ]
    },
    {
        id: 12,
        chapter: "Глава 12/12",
        emoji: "🔮",
        title: "Как ты видишь своё ближайшее будущее, если жить так же?",
        answers: [
            { text: "Полным энергией", points: 5, hasKey: true },
            { text: "Средним, но терпимо", points: 2, hasKey: false },
            { text: "Сил совсем не останется", points: 0, hasKey: false }
        ]
    }
];

// Numerology Types (1-7)
const numerologyTypes = {
    1: {
        name: "Лидер",
        description: "Ты рождена вести за собой и тратить много сил на достижения. Но твоя энергия утекает в контроль и постоянное напряжение.\n\nГлавная боль — нервная система и стресс: ты часто работаешь «на износ», даже когда организм кричит «стоп».\n\nИз-за этого биологический возраст растёт быстрее: тело живёт в режиме постоянной готовности к бою."
    },
    2: {
        name: "Миротворец",
        description: "Ты умеешь объединять людей и заботиться о них. Но твоя энергия сливается в чужие эмоции и конфликты.\n\nГлавная боль — переутомление от отношений: ты глотаешь чужой негатив и несёшь его в теле.\n\nЭто бьёт по сну, гормонам и иммунитету, делая организм старше."
    },
    3: {
        name: "Творец",
        description: "Ты полна идей, креатива, света. Но твоя энергия утекает в хаос и отсутствие режима.\n\nГлавная боль — несобранность: вдохновение приходит, а тело не успевает восстановиться.\n\nБиологический возраст растёт, потому что организм живёт без цикла и системности."
    },
    4: {
        name: "Труженица",
        description: "Ты можешь работать больше, чем другие, и доводишь до конца всё. Но твоя энергия сливается в переутомление и обязанности.\n\nГлавная боль — хроническая усталость: ты тащишь даже тогда, когда организм пуст.\n\nЭто ускоряет старение, потому что тело не знает отдыха и восстановления."
    },
    5: {
        name: "Искатель",
        description: "Ты любишь свободу, перемены и драйв. Но твоя энергия утекает в избыток стимулов: кофе, сладкое, эмоции, новости.\n\nГлавная боль — нервная система и сон: мозг перегружается, тело не отдыхает.\n\nБиологический возраст растёт, потому что организму не хватает стабильности и режима."
    },
    6: {
        name: "Заботливая",
        description: "Ты умеешь любить и отдавать другим. Но твоя энергия утекает в чужие потребности и чужие проблемы.\n\nГлавная боль — истощение тела: ты часто забываешь про себя, и организм расплачивается кожей, гормонами и усталостью.\n\nБиологический возраст растёт, потому что твой ресурс уходит не на тебя."
    },
    7: {
        name: "Мыслитель",
        description: "Ты глубока и умна, умеешь анализировать. Но твоя энергия утекает в мысли и тревоги.\n\nГлавная боль — психосоматика и бессонница: мозг не выключается даже ночью.\n\nБиологический возраст растёт, потому что тело не может отдохнуть от постоянной работы разума."
    }
};

// Initialize App
function initApp() {
    if (tg) {
        tg.ready();
        tg.expand();

        // Enable fullscreen mode (Telegram WebApp API v6.1+)
        if (tg.requestFullscreen) {
            tg.requestFullscreen();
        }

        tg.setHeaderColor('#F7F1E8');
        tg.setBackgroundColor('#F7F1E8');
        tg.enableClosingConfirmation();
    }
}

// Start Test
function startTest() {
    showScreen('birthday-screen');
    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

// Save Birthday
function saveBirthday() {
    const birthdayInput = document.getElementById('birthdayInput');
    const birthday = birthdayInput.value;

    if (!birthday) {
        alert('Пожалуйста, введи дату рождения');
        return;
    }

    appState.birthday = new Date(birthday);
    appState.calendarAge = calculateAge(appState.birthday);
    appState.numerologyType = calculateNumerologyType(appState.birthday);

    showScreen('question-screen');
    loadQuestion(0);

    if (tg) tg.HapticFeedback?.impactOccurred('medium');
}

// Calculate Age
function calculateAge(birthday) {
    const today = new Date();
    let age = today.getFullYear() - birthday.getFullYear();
    const monthDiff = today.getMonth() - birthday.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthday.getDate())) {
        age--;
    }

    return age;
}

// Calculate Numerology Type (1-7)
function calculateNumerologyType(birthday) {
    const day = birthday.getDate();
    const month = birthday.getMonth() + 1;
    const year = birthday.getFullYear();

    // Складываем все цифры даты
    let sum = 0;
    const dateString = `${day}${month}${year}`;

    for (let digit of dateString) {
        sum += parseInt(digit);
    }

    // Сводим к числу от 1 до 9
    while (sum > 9) {
        let newSum = 0;
        const sumString = sum.toString();
        for (let digit of sumString) {
            newSum += parseInt(digit);
        }
        sum = newSum;
    }

    // Ограничиваем до 7 типов
    return sum > 7 ? sum - 7 : sum;
}

// Load Question
function loadQuestion(index) {
    if (index >= questions.length) {
        calculateResults();
        showResults();
        return;
    }

    const question = questions[index];
    appState.currentQuestion = index;

    console.log(`Загрузка вопроса ${index + 1}, ключей в appState: ${appState.keysCollected}`);

    // Update progress
    const progress = ((index + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;

    // Update chapter number
    document.getElementById('chapterNumber').textContent = question.chapter;

    // Update keys count
    const keysElement = document.getElementById('keysCount');
    if (keysElement) {
        keysElement.textContent = appState.keysCollected;
        console.log(`Обновлён счётчик ключей в DOM: ${appState.keysCollected}`);
    } else {
        console.error('Элемент keysCount не найден!');
    }

    // Update visual
    document.getElementById('questionVisual').textContent = question.emoji;

    // Update title
    document.getElementById('questionTitle').textContent = question.title;

    // Update answers
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';

    question.answers.forEach((answer, answerIndex) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.innerHTML = `<span class="answer-emoji"></span>${answer.text}`;
        btn.onclick = () => selectAnswer(answerIndex);
        answersContainer.appendChild(btn);
    });
}

// Select Answer
function selectAnswer(answerIndex) {
    const question = questions[appState.currentQuestion];
    const answer = question.answers[answerIndex];

    // Disable all buttons to prevent double-click
    document.querySelectorAll('.answer-btn').forEach(btn => btn.disabled = true);

    // Save answer
    appState.answers.push({
        questionId: question.id,
        answerIndex: answerIndex,
        points: answer.points,
        hasKey: answer.hasKey
    });

    // Add key if answer has key FIRST
    if (answer.hasKey) {
        appState.keysCollected++;
        console.log(`Ключ добавлен! Всего ключей: ${appState.keysCollected}`);

        // Show key animation
        if (tg) tg.HapticFeedback?.notificationOccurred('success');
    }

    console.log(`Вопрос ${question.id}: выбран ответ ${answerIndex}, ключ: ${answer.hasKey}, всего ключей: ${appState.keysCollected}`);

    // Move to next question immediately (loadQuestion will update the counter)
    loadQuestion(appState.currentQuestion + 1);
}

// Calculate Results
function calculateResults() {
    // Calculate total points (баллы "устарения")
    const totalPoints = appState.answers.reduce((sum, answer) => sum + answer.points, 0);

    // Биологический возраст = паспортный возраст + баллы устарения
    appState.biologicalAge = appState.calendarAge + totalPoints;
}

// Show Results
function showResults() {
    showScreen('results-screen');

    // Update ages
    document.getElementById('calendarAge').textContent = appState.calendarAge;
    document.getElementById('biologicalAge').textContent = appState.biologicalAge;
    document.getElementById('finalKeysCount').textContent = appState.keysCollected;

    // Get age difference
    const diff = appState.biologicalAge - appState.calendarAge;

    // Update result description
    const resultDescription = document.getElementById('resultDescription');

    if (diff <= 7) {
        resultDescription.innerHTML = `
            <h3>🟠 Биологический возраст +${diff} лет</h3>
            <p>Твоё тело уже старше календаря на ${diff} лет.</p>
            <p>Это значит, что энергия уходит быстрее, чем восстанавливается.</p>
            <h4>Где теряется ресурс:</h4>
            <ul>
                <li>сон становится менее глубоким, ты просыпаешься не полностью отдохнувшей;</li>
                <li>нервная система в постоянном напряжении, даже когда внешне всё спокойно;</li>
                <li>кожа и волосы теряют свежесть раньше, чем должны.</li>
            </ul>
            <p><strong>⚠️ Если оставить всё как есть, через год-два прибавится ещё +5 лет сверху.</strong></p>
        `;
    } else if (diff <= 12) {
        resultDescription.innerHTML = `
            <h3>🔴 Биологический возраст +${diff} лет</h3>
            <p>Твой организм живёт в ускоренном ритме — биологический возраст выше календарного на ${diff} лет.</p>
            <h4>Где теряется ресурс:</h4>
            <ul>
                <li>стресс и тревожность не отпускают даже ночью, из-за этого сон не восстанавливает тело;</li>
                <li>пульс чаще повышен, сердце работает с перегрузкой;</li>
                <li>гормональный фон и обмен веществ начинают давать сбои (лишний вес, слабый иммунитет, упадок сил).</li>
            </ul>
            <p><strong>⚠️ Тело уже в режиме «аварийного ресурса». Ты можешь внешне справляться, но внутренние резервы быстро сгорают.</strong></p>
        `;
    } else {
        resultDescription.innerHTML = `
            <h3>⚫️ Биологический возраст +${diff} лет</h3>
            <p>Твой организм старше календарного на ${diff} лет.</p>
            <p>Это значит, что тело уже живёт в энергетических долгах.</p>
            <h4>Где теряется ресурс:</h4>
            <ul>
                <li>хроническая усталость не проходит даже после сна или отдыха;</li>
                <li>кожа, волосы и тело стареют заметно быстрее — это отражение внутреннего износа;</li>
                <li>нервная система на пределе, любое напряжение ощущается как перегруз;</li>
                <li>иммунитет снижен, тело чаще даёт сбои.</li>
            </ul>
            <p><strong>⚠️ Это сигнал: организм не справляется, и дальше разница между паспортным и биологическим возрастом будет только расти.</strong></p>
        `;
    }

    // Update vessel visual based on result
    const resultLight = document.getElementById('resultLight');
    if (diff <= 7) {
        resultLight.style.opacity = '0.6';
    } else if (diff <= 12) {
        resultLight.style.opacity = '0.3';
    } else {
        resultLight.style.opacity = '0.1';
    }
}

// Show Numerology
function showNumerology() {
    showScreen('numerology-screen');

    const type = numerologyTypes[appState.numerologyType];

    document.getElementById('numerologyType').textContent = type.name;
    document.getElementById('numerologyDescription').textContent = type.description;

    if (tg) tg.HapticFeedback?.impactOccurred('medium');
}

// Show Final
function showFinal() {
    showScreen('final-screen');

    if (tg) tg.HapticFeedback?.impactOccurred('heavy');
}

// Order Ring
function orderRing() {
    if (tg) {
        // Send data to bot
        const orderData = {
            action: 'order_ring',
            calendarAge: appState.calendarAge,
            biologicalAge: appState.biologicalAge,
            ageDifference: appState.biologicalAge - appState.calendarAge,
            keysCollected: appState.keysCollected,
            numerologyType: appState.numerologyType,
            user: tg.initDataUnsafe?.user || null
        };

        tg.sendData(JSON.stringify(orderData));
        tg.HapticFeedback?.notificationOccurred('success');

        // Open link to buy ring
        tg.openLink('https://ishodnyi-kod.com/smartring');
    } else {
        // Fallback для браузера
        window.open('https://ishodnyi-kod.com/smartring', '_blank');
    }
}

// Show Screen
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('App error:', e.error);
    if (tg?.showAlert) {
        tg.showAlert('Произошла ошибка. Попробуй перезагрузить приложение.');
    }
});

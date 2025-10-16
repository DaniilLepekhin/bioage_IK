// Telegram WebApp
let tg = window.Telegram?.WebApp;

// App State
const appState = {
    currentChapter: 0,
    maxUnlockedChapter: 0,
    answers: [],
    birthday: null,
    calendarAge: 0,
    biologicalAge: 0,
    numerologyType: 0,
    completedChapters: []
};

// Background images from CDN for each chapter
const chapterBackgrounds = [
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_1.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_2.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_3.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_4.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_5.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_6.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_7.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_8.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_9.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_10.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_11.png',
    'https://storage.daniillepekhin.com/Regina/bioageapp/answer_12.png'
];

// Questions (12 глав) - From Figma designs
// Answer A (best) = 0 years, Answer B (middle) = 1.5 years, Answer C (worst) = 2.5 years
const questions = [
    {
        id: 1,
        title: "Какое твоё утро чаще всего?",
        titleHtml: 'Какое твоё<br>утро <span class="gold-text">чаще всего</span>',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_1.mp4',
        answers: [
            { text: "Спокойное, лёгкое ☀️", years: 0 },
            { text: "Немного в спешке ⏰", years: 1.5 },
            { text: "Сразу стресс и усталость 🥱", years: 2.5 }
        ]
    },
    {
        id: 2,
        title: "Как часто ты полноценно завтракаешь?",
        titleHtml: 'Как часто ты<br><span class="gold-text">полноценно</span> завтракаешь?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_2.mp4',
        answers: [
            { text: "Каждый день 🍳", years: 0 },
            { text: "Иногда, 2–3 раза в неделю", years: 1.5 },
            { text: "Почти никогда", years: 2.5 }
        ]
    },
    {
        id: 3,
        title: "Сколько энергии в твоём сосуде сейчас?",
        titleHtml: 'Сколько энергии<br>в твоём <span class="gold-text">сосуде сейчас</span>?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_3.mp4',
        answers: [
            { text: "Полный ✨", years: 0 },
            { text: "Половина 🔆", years: 1.5 },
            { text: "Почти пуст 🕳", years: 2.5 }
        ]
    },
    {
        id: 4,
        title: "Делаешь ли ты физические упражнения?",
        titleHtml: 'Делаешь ли ты<br><span class="gold-text">физические</span> упражнения?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_4.mp4',
        answers: [
            { text: "Да, 4–5 раз в неделю и чаще", years: 0 },
            { text: "Иногда, 1–2 раза в неделю", years: 1.5 },
            { text: "Почти никогда", years: 2.5 }
        ]
    },
    {
        id: 5,
        title: "Как обычно чувствуешь себя вечером?",
        titleHtml: 'Как обычно<br>чувствуешь себя <span class="gold-text">вечером</span>?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_5.mp4',
        answers: [
            { text: "Лёгкая и довольная", years: 0 },
            { text: "Немного уставшая", years: 1.5 },
            { text: "Полностью на нуле", years: 2.5 }
        ]
    },
    {
        id: 6,
        title: "Что чаще отражает зеркало?",
        titleHtml: 'Что чаще<br><span class="gold-text">отражает</span> зеркало?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_6.mp4',
        answers: [
            { text: "Сияющая кожа ✨", years: 0 },
            { text: "Более-менее норм", years: 1.5 },
            { text: "Уставшая и тусклая", years: 2.5 }
        ]
    },
    {
        id: 7,
        title: "Как ты спишь последние недели?",
        titleHtml: 'Как ты спишь<br><span class="gold-text">последние</span> недели?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_7.mp4',
        answers: [
            { text: "Быстро засыпаю, сплю глубоко", years: 0 },
            { text: "Засыпаю дольше, сон рвётся", years: 1.5 },
            { text: "Заснуть тяжело, сон поверхностный", years: 2.5 }
        ]
    },
    {
        id: 8,
        title: "Сколько кофе или сладкого нужно, чтобы включиться?",
        titleHtml: 'Сколько кофе или<br>сладкого нужно,<br>чтобы <span class="gold-text">включиться</span>?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_8.mp4',
        answers: [
            { text: "Не нужно", years: 0 },
            { text: "1–2 чашки", years: 1.5 },
            { text: "Больше 3 чашек", years: 2.5 }
        ]
    },
    {
        id: 9,
        title: "Чувствуешь ли ты себя лучше или хуже, чем год назад?",
        titleHtml: 'Чувствуешь ли ты себя<br><span class="gold-text">лучше или хуже</span>,<br>чем год назад?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_9_smaller.mp4',
        answers: [
            { text: "Лучше, энергии больше", years: 0 },
            { text: "Примерно так же", years: 1.5 },
            { text: "Хуже, энергии меньше", years: 2.5 }
        ]
    },
    {
        id: 10,
        title: "Как часто ты болеешь простудой?",
        titleHtml: 'Как часто ты<br>болеешь <span class="gold-text">простудой</span>?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_10_smaller.mp4',
        answers: [
            { text: "Почти никогда", years: 0 },
            { text: "1–2 раза в год", years: 1.5 },
            { text: "Чаще 3 раз в год", years: 2.5 }
        ]
    },
    {
        id: 11,
        title: "Можешь ли ты сконцентрироваться на задаче дольше часа?",
        titleHtml: 'Можешь ли ты<br><span class="gold-text">сконцентрироваться</span><br>на задаче дольше часа?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_11_smaller.mp4',
        answers: [
            { text: "Да, легко", years: 0 },
            { text: "Иногда получается", years: 1.5 },
            { text: "Нет, сложно", years: 2.5 }
        ]
    },
    {
        id: 12,
        title: "Как ты оцениваешь свой уровень стресса?",
        titleHtml: 'Как ты оцениваешь<br>свой уровень <span class="gold-text">стресса</span>?',
        videoUrl: 'https://storage.daniillepekhin.com/Regina/bioageapp/answer_12_smaller.mp4',
        answers: [
            { text: "Низкий, справляюсь легко", years: 0 },
            { text: "Средний, бывают трудности", years: 1.5 },
            { text: "Высокий, часто перегружена", years: 2.5 }
        ]
    }
];

// Numerology descriptions with video URLs
const numerologyDescriptions = {
    1: "Лидер. Ты рождена вести за собой и тратить много сил на достижения. Но твоя энергия утекает в контроль и постоянное напряжение.\nГлавная боль — нервная система и стресс: ты часто работаешь «на износ», даже когда организм кричит «стоп».\nИз-за этого биологический возраст растёт быстрее: тело живёт в режиме постоянной готовности к бою.",
    2: "Миротворец. Ты умеешь объединять людей и заботиться о них. Но твоя энергия сливается в чужие эмоции и конфликты.\nГлавная боль — переутомление от отношений: ты глотаешь чужой негатив и несёшь его в теле.\nЭто бьёт по сну, гормонам и иммунитету, делая организм старше.",
    3: "Творец. Ты полна идей, креатива, света. Но твоя энергия утекает в хаос и отсутствие режима.\nГлавная боль — несобранность: вдохновение приходит, а тело не успевает восстановиться.\nБиологический возраст растёт, потому что организм живёт без цикла и системности.",
    4: "Труженица. Ты можешь работать больше, чем другие, и доводишь до конца всё. Но твоя энергия сливается в переутомление и обязанности.\nГлавная боль — хроническая усталость: ты тащишь даже тогда, когда организм пуст.\nЭто ускоряет старение, потому что тело не знает отдыха и восстановления.",
    5: "Искатель. Ты любишь свободу, перемены и драйв. Но твоя энергия утекает в избыток стимулов: кофе, сладкое, эмоции, новости.\nГлавная боль — нервная система и сон: мозг перегружается, тело не отдыхает.\nБиологический возраст растёт, потому что организму не хватает стабильности и режима.",
    6: "Заботливая. Ты умеешь любить и отдавать другим. Но твоя энергия утекает в чужие потребности и чужие проблемы.\nГлавная боль — истощение тела: ты часто забываешь про себя, и организм расплачивается кожей, гормонами и усталостью.\nБиологический возраст растёт, потому что твой ресурс уходит не на тебя.",
    7: "Мыслитель. Ты глубока и умна, умеешь анализировать. Но твоя энергия утекает в мысли и тревоги.\nГлавная боль — психосоматика и бессонница: мозг не выключается даже ночью.\nБиологический возраст растёт, потому что нервная система постоянно в стрессе.",
    8: "Контролёр. Ты сильная, ответственная и привыкла держать всё под контролем.\nНо твоя энергия утекает в напряжение, страх потери и попытки «всё удержать».\nГлавная боль — перенапряжение и проблемы с давлением, спиной, сердцем.\nБиологический возраст растёт, потому что ты живёшь в режиме выживания, а не доверия.",
    9: "Спасатель. Ты чуткая, мудрая и умеешь сочувствовать. Но твоя энергия утекает в чужую боль и желание «спасти всех».\nГлавная боль — эмоциональное выгорание и чувство вины за то, что живёшь для себя.\nБиологический возраст растёт, потому что ты несёшь на себе то, что уже пора отпустить."
};

// Numerology video URLs
const numerologyVideos = {
    1: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_1_smaller.mp4',
    2: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_2_smaller.mp4',
    3: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_3_smaller.mp4',
    4: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_4_smaller.mp4',
    5: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_5_smaller.mp4',
    6: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_6_smaller.mp4',
    7: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_7_smaller.mp4',
    8: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_8_smaller.mp4',
    9: 'https://storage.daniillepekhin.com/Regina/bioageapp/numerolog_9_smaller.mp4'
};

// Date drums state
let dateDigits = ['1', '1', '1', '1', '1', '1', '1', '1'];
let currentPosition = 0;

// ===== INITIALIZATION =====
function init() {
    if (tg) {
        tg.ready();
        tg.expand();
        tg.setHeaderColor('#18130F');
        tg.setBackgroundColor('#18130F');
        tg.enableClosingConfirmation();
    }

    // Send statistics on app start
    sendStatistics();

    // Check for debug screen parameter
    const urlParams = new URLSearchParams(window.location.search);
    const debugScreen = urlParams.get('screen');

    console.log('DEBUG: Init called, screen parameter:', debugScreen);

    if (debugScreen === 'tool') {
        console.log('DEBUG: Switching to tool screen');
        // Skip to tool screen for testing
        const birthdayScreen = document.getElementById('birthday-screen');
        const toolScreen = document.getElementById('tool-screen');

        birthdayScreen.classList.remove('active');
        toolScreen.classList.add('active');

        console.log('DEBUG: Tool screen should now be visible');
        return;
    } else if (debugScreen === 'premium') {
        console.log('DEBUG: Switching to premium screen');
        // Skip to premium screen for testing
        const birthdayScreen = document.getElementById('birthday-screen');
        const premiumScreen = document.getElementById('premium-screen');

        birthdayScreen.classList.remove('active');
        premiumScreen.classList.add('active');

        console.log('DEBUG: Premium screen should now be visible');
        return;
    } else if (debugScreen === 'october') {
        console.log('DEBUG: Switching to october screen');
        const birthdayScreen = document.getElementById('birthday-screen');
        const octoberScreen = document.getElementById('october-club-screen');

        birthdayScreen.classList.remove('active');
        octoberScreen.classList.add('active');

        console.log('DEBUG: October screen should now be visible');
        return;
    } else if (debugScreen === 'sales') {
        console.log('DEBUG: Switching to sales screen');
        // Skip to sales screen for testing
        const birthdayScreen = document.getElementById('birthday-screen');
        const salesScreen = document.getElementById('sales-screen');

        console.log('DEBUG: Birthday screen:', birthdayScreen);
        console.log('DEBUG: Sales screen:', salesScreen);

        birthdayScreen.classList.remove('active');
        salesScreen.classList.add('active');

        // Load sales video
        const salesVideo = document.getElementById('salesVideo');
        if (salesVideo && !salesVideo.src) {
            salesVideo.src = 'https://storage.daniillepekhin.com/Regina/bioageapp/video3.mp4';
            salesVideo.load();
            salesVideo.play().catch(e => console.log('Autoplay prevented:', e));
        }

        console.log('DEBUG: Sales screen should now be visible');
        return;
    } else if (debugScreen === 'numerology') {
        // Skip to numerology screen for testing
        document.getElementById('birthday-screen').classList.remove('active');
        document.getElementById('numerology-screen').classList.add('active');
        document.getElementById('numerologyNumberDisplay').textContent = '5';
        return;
    } else if (debugScreen === 'results') {
        // Skip to results screen for testing
        document.getElementById('birthday-screen').classList.remove('active');
        document.getElementById('bioage-result-screen').classList.add('active');
        return;
    }

    // Initialize date picker drums
    initDateDrums();
}

// ===== STATISTICS =====
function sendStatistics() {
    try {
        // Parse UTM parameters from URL
        const urlParams = new URLSearchParams(window.location.search);
        const utm_campaign = urlParams.get('utm_campaign') || '';
        const utm_medium = urlParams.get('utm_medium') || '';
        const utm_source = urlParams.get('utm_source') || '';
        const utm_content = urlParams.get('utm_content') || '';
        const utm_term = urlParams.get('utm_term') || '';
        const client_id = urlParams.get('client_id') || '';

        // Get metka from URL if provided, otherwise create from UTM parameters
        let metka = urlParams.get('metka') || '';
        if (!metka) {
            const utmParts = [utm_campaign, utm_medium, utm_source, utm_content, utm_term].filter(p => p);
            metka = utmParts.join('_');
        }

        // Get Telegram user data
        const tgUser = tg?.initDataUnsafe?.user || {};
        let platform_id = tgUser.id || 0;
        const tg_username = tgUser.username || '';

        // If couldn't get platform_id from Telegram, try to get from URL
        if (!platform_id) {
            platform_id = parseInt(urlParams.get('platform_id')) || 0;
        }

        // Prepare statistics data
        const statsData = {
            platform_id: platform_id,
            client_id: client_id,
            tg_username: tg_username,
            product_name: "ЗДОРОВЬЕ ЭНЕРГИЯ И КРАСОТА WEBAPP",
            group_bot: "webapp",
            metka: metka,
            utm_campaign: utm_campaign,
            utm_medium: utm_medium,
            utm_source: utm_source,
            utm_content: utm_content,
            utm_term: utm_term
        };

        console.log('Sending statistics:', statsData);

        // Send POST request
        fetch('https://n8n4.daniillepekhin.ru/webhook/statics_all_baze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(statsData)
        })
        .then(response => {
            console.log('Statistics sent successfully:', response.status);
        })
        .catch(error => {
            console.error('Error sending statistics:', error);
        });
    } catch (error) {
        console.error('Error in sendStatistics:', error);
    }
}

function sendBirthdayStatistics(day, month, year) {
    try {
        console.log('=== Birthday Statistics Function Called ===');
        console.log('Input:', { day, month, year });

        // Get Telegram user data
        const tgUser = tg?.initDataUnsafe?.user || {};
        let platform_id = tgUser.id || 0;
        console.log('Platform ID from Telegram:', platform_id);

        // If couldn't get platform_id from Telegram, try to get from URL
        if (!platform_id) {
            const urlParams = new URLSearchParams(window.location.search);
            platform_id = parseInt(urlParams.get('platform_id')) || 0;
            console.log('Platform ID from URL:', platform_id);
        }

        // Format date as DD.MM.YYYY
        const dayStr = day.toString().padStart(2, '0');
        const monthStr = month.toString().padStart(2, '0');
        const client_date = `${dayStr}.${monthStr}.${year}`;

        // Prepare statistics data
        const statsData = {
            platform_id: platform_id,
            product_name: "ЗДОРОВЬЕ ЭНЕРГИЯ И КРАСОТА WEBAPP",
            client_date: client_date
        };

        console.log('Sending birthday statistics to webhook:', statsData);

        // Send POST request
        fetch('https://n8n4.daniillepekhin.ru/webhook/statics_all_baze_clientdate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(statsData)
        })
        .then(response => {
            console.log('Birthday statistics response status:', response.status);
            return response.text();
        })
        .then(text => {
            console.log('Birthday statistics response body:', text);
        })
        .catch(error => {
            console.error('Error sending birthday statistics:', error);
        });
    } catch (error) {
        console.error('Error in sendBirthdayStatistics:', error);
    }
}

function sendEndBotStatistics() {
    try {
        // Get Telegram user data
        const tgUser = tg?.initDataUnsafe?.user || {};
        let platform_id = tgUser.id || 0;

        // If couldn't get platform_id from Telegram, try to get from URL
        if (!platform_id) {
            const urlParams = new URLSearchParams(window.location.search);
            platform_id = parseInt(urlParams.get('platform_id')) || 0;
        }

        // Prepare statistics data
        const statsData = {
            platform_id: platform_id,
            product_name: "ЗДОРОВЬЕ ЭНЕРГИЯ И КРАСОТА WEBAPP"
        };

        console.log('Sending end bot statistics:', statsData);

        // Send POST request
        fetch('https://n8n4.daniillepekhin.ru/webhook/statics_all_baze_endbot', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(statsData)
        })
        .then(response => {
            console.log('End bot statistics sent successfully:', response.status);
        })
        .catch(error => {
            console.error('Error sending end bot statistics:', error);
        });
    } catch (error) {
        console.error('Error in sendEndBotStatistics:', error);
    }
}

// ===== DATE DRUMS FUNCTIONALITY =====
function initDateDrums() {
    const drumsContainer = document.getElementById('drums-container');
    const dateInput = document.getElementById('date-input');

    // Update initial display
    updateDrumsDisplay();

    // Click on drums - toggle custom calendar
    drumsContainer.addEventListener('click', () => {
        toggleCustomCalendar();
        if (tg) tg.HapticFeedback?.impactOccurred('light');
    });

    // Handle keyboard input
    dateInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 8) {
            value = value.slice(0, 8);
        }

        for (let i = 0; i < 8; i++) {
            if (i < value.length) {
                dateDigits[i] = value[i];
            } else {
                dateDigits[i] = '1';
            }
        }

        currentPosition = value.length;
        updateDrumsDisplay();

        if (tg) tg.HapticFeedback?.impactOccurred('light');
        e.target.value = value;
    });

    // Auto-focus on page load
    setTimeout(() => {
        dateInput.focus();
    }, 500);
}

function updateDrumsDisplay() {
    const drumIds = ['day1', 'day2', 'month1', 'month2', 'year1', 'year2', 'year3', 'year4'];

    drumIds.forEach((id, index) => {
        const drum = document.getElementById(id);
        const newValue = dateDigits[index];

        if (drum.textContent !== newValue) {
            drum.style.transition = 'transform 0.2s ease';
            drum.style.transform = 'rotateX(90deg)';

            setTimeout(() => {
                drum.textContent = newValue;
                drum.style.transform = 'rotateX(0deg)';
            }, 100);
        }
    });
}

function isValidDate() {
    const day = parseInt(dateDigits[0] + dateDigits[1]);
    const month = parseInt(dateDigits[2] + dateDigits[3]);
    const year = parseInt(dateDigits[4] + dateDigits[5] + dateDigits[6] + dateDigits[7]);

    if (day < 1 || day > 31) return false;
    if (month < 1 || month > 12) return false;
    if (year < 1900 || year > 2024) return false;

    return true;
}

// ===== CUSTOM CALENDAR =====
function initCustomCalendar() {
    const daySelect = document.getElementById('daySelect');
    const monthSelect = document.getElementById('monthSelect');
    const yearSelect = document.getElementById('yearSelect');

    // Clear existing options
    daySelect.innerHTML = '';
    monthSelect.innerHTML = '';
    yearSelect.innerHTML = '';

    // Populate days (1-31)
    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        option.value = i.toString().padStart(2, '0');
        option.textContent = i;
        daySelect.appendChild(option);
    }

    // Populate months
    const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    months.forEach((month, index) => {
        const option = document.createElement('option');
        option.value = (index + 1).toString().padStart(2, '0');
        option.textContent = month;
        monthSelect.appendChild(option);
    });

    // Populate years (1900-2024)
    for (let i = 2024; i >= 1900; i--) {
        const option = document.createElement('option');
        option.value = i.toString();
        option.textContent = i;
        yearSelect.appendChild(option);
    }

    // Set current values
    if (dateDigits.join('') !== '11111111') {
        const day = dateDigits[0] + dateDigits[1];
        const month = dateDigits[2] + dateDigits[3];
        const year = dateDigits[4] + dateDigits[5] + dateDigits[6] + dateDigits[7];

        daySelect.value = day;
        monthSelect.value = month;
        yearSelect.value = year;
    } else {
        daySelect.value = '01';
        monthSelect.value = '01';
        yearSelect.value = '2000';
    }
}

function toggleCustomCalendar() {
    const calendar = document.getElementById('customCalendar');
    const isActive = calendar.classList.contains('active');

    if (!isActive) {
        initCustomCalendar();
        calendar.classList.add('active');
    } else {
        calendar.classList.remove('active');
    }
}

function confirmDate() {
    const daySelect = document.getElementById('daySelect');
    const monthSelect = document.getElementById('monthSelect');
    const yearSelect = document.getElementById('yearSelect');

    const day = daySelect.value;
    const month = monthSelect.value;
    const year = yearSelect.value;

    dateDigits[0] = day[0];
    dateDigits[1] = day[1];
    dateDigits[2] = month[0];
    dateDigits[3] = month[1];
    dateDigits[4] = year[0];
    dateDigits[5] = year[1];
    dateDigits[6] = year[2];
    dateDigits[7] = year[3];

    updateDrumsDisplay();
    document.getElementById('date-input').value = day + month + year;
    document.getElementById('customCalendar').classList.remove('active');

    if (tg) tg.HapticFeedback?.notificationOccurred('success');
}

// ===== START JOURNEY =====
function startJourney() {
    if (dateDigits.join('') === '11111111') {
        showNotification('Пожалуйста, введи дату рождения');
        return;
    }

    const day = parseInt(dateDigits[0] + dateDigits[1]);
    const month = parseInt(dateDigits[2] + dateDigits[3]);
    const year = parseInt(dateDigits[4] + dateDigits[5] + dateDigits[6] + dateDigits[7]);

    if (!isValidDate() || day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2024) {
        showNotification('Пожалуйста, введи корректную дату рождения');
        return;
    }

    appState.birthday = new Date(year, month - 1, day);
    const today = new Date();
    let age = today.getFullYear() - appState.birthday.getFullYear();

    // Check if birthday hasn't occurred yet this year
    const monthDiff = today.getMonth() - appState.birthday.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < appState.birthday.getDate())) {
        age--;
    }

    appState.calendarAge = age;

    // Calculate numerology
    appState.numerologyType = calculateNumerology(day);

    // Initialize roadmap with first chapter unlocked
    appState.maxUnlockedChapter = 0;

    // Send birthday statistics
    sendBirthdayStatistics(day, month, year);

    flipPage('birthday-screen', 'intro-screen');

    // Unmute intro video after page transition
    setTimeout(() => {
        const introVideo = document.getElementById('introVideo');
        if (introVideo) {
            introVideo.muted = false;
            introVideo.play().catch(e => console.log('Video play failed:', e));
        }
    }, 150);

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

function openRoadmap() {
    flipPage('intro-screen', 'roadmap-screen');
    updateChapterStates();

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

// ===== ROADMAP FUNCTIONALITY =====
function updateChapterStates() {
    for (let i = 1; i <= 12; i++) {
        const chapterBtn = document.querySelector(`.chapter-item[data-chapter="${i}"]`);
        if (chapterBtn) {
            const chapterIndex = i - 1;

            // Remove all state classes
            chapterBtn.classList.remove('locked', 'completed');

            if (appState.completedChapters.includes(chapterIndex)) {
                chapterBtn.classList.add('completed');
            } else if (chapterIndex > appState.maxUnlockedChapter) {
                chapterBtn.classList.add('locked');
            }
        }
    }
}

function scrollToChapter(chapterNum) {
    const chapterBtn = document.querySelector(`.chapter-item[data-chapter="${chapterNum}"]`);
    if (chapterBtn) {
        setTimeout(() => {
            chapterBtn.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 200);
    }
}

function openChapter(chapterNum) {
    const index = chapterNum - 1;

    // Check if chapter is locked
    if (index > appState.maxUnlockedChapter) {
        showNotification('Эта глава пока закрыта');
        if (tg) tg.HapticFeedback?.notificationOccurred('error');
        return;
    }

    appState.currentChapter = index;
    const question = questions[index];

    // Update chapter screen
    document.getElementById('chapterNumBtn').textContent = `ГЛАВА ${chapterNum}`;
    document.getElementById('questionText').innerHTML = question.titleHtml || question.title;

    // Set background image for this chapter
    const bgImage = document.querySelector('.chapter-bg-image');
    if (bgImage && chapterBackgrounds[index]) {
        bgImage.src = chapterBackgrounds[index];
        bgImage.setAttribute('data-chapter', chapterNum);
        console.log('Loading background:', chapterBackgrounds[index]);
        bgImage.onerror = () => console.error('Failed to load background image');
        bgImage.onload = () => console.log('Background loaded successfully');
    }

    // Set video if available
    const videoElement = document.getElementById('chapterVideo');
    console.log('=== Video Debug ===');
    console.log('Chapter:', chapterNum);
    console.log('Video element:', videoElement);
    console.log('Question videoUrl:', question.videoUrl);

    if (videoElement && question.videoUrl) {
        videoElement.src = question.videoUrl;
        videoElement.load(); // Force reload
        videoElement.style.display = 'block';
        console.log('Loading video:', question.videoUrl);

        // Unmute and play after a short delay
        setTimeout(() => {
            videoElement.muted = false;
            videoElement.play().catch(err => {
                console.log('Autoplay prevented, user interaction needed:', err);
            });
        }, 150);
    } else if (videoElement) {
        videoElement.removeAttribute('src');
        videoElement.style.display = 'none';
        console.log('No video for this chapter');
    }

    // Generate answers
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';

    question.answers.forEach((answer, answerIndex) => {
        const btn = document.createElement('button');
        btn.className = 'answer-option';
        btn.textContent = `${(answerIndex + 1).toString().padStart(2, '0')}. ${answer.text}`;
        btn.onclick = () => selectAnswer(answerIndex);
        answersContainer.appendChild(btn);
    });

    flipPage('roadmap-screen', 'chapter-screen');

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

function selectAnswer(answerIndex) {
    const question = questions[appState.currentChapter];
    const answer = question.answers[answerIndex];

    // Проверяем, был ли уже ответ на эту главу
    const existingAnswerIndex = appState.answers.findIndex(a => a.questionId === question.id);

    if (existingAnswerIndex !== -1) {
        // Если уже отвечали на эту главу, заменяем ответ
        appState.answers[existingAnswerIndex] = {
            questionId: question.id,
            answerIndex: answerIndex,
            years: answer.years
        };
    } else {
        // Если первый раз отвечаем, добавляем
        appState.answers.push({
            questionId: question.id,
            answerIndex: answerIndex,
            years: answer.years
        });
    }

    // Добавляем главу в completedChapters только если её там ещё нет
    if (!appState.completedChapters.includes(appState.currentChapter)) {
        appState.completedChapters.push(appState.currentChapter);
    }

    // Unlock next chapter
    if (appState.currentChapter + 1 > appState.maxUnlockedChapter) {
        appState.maxUnlockedChapter = appState.currentChapter + 1;
    }

    console.log('Completed:', appState.completedChapters.length, 'Total:', questions.length);
    console.log('Current chapter:', appState.currentChapter, 'Max unlocked:', appState.maxUnlockedChapter);

    if (tg) tg.HapticFeedback?.notificationOccurred('success');

    // Check if all chapters completed
    if (appState.completedChapters.length >= questions.length) {
        console.log('All completed! Going to results.');
        calculateResults();
        flipPage('chapter-screen', 'bioage-result-screen');
    } else {
        console.log('Going back to roadmap. Remaining:', questions.length - appState.completedChapters.length);
        flipPage('chapter-screen', 'roadmap-screen');
        updateChapterStates();
        // Scroll to the next chapter after the one we just completed
        const nextChapter = appState.currentChapter + 2; // +2 because currentChapter is 0-indexed and we want next
        scrollToChapter(Math.min(nextChapter, 12));
    }
}

function backToRoadmap() {
    flipPage('chapter-screen', 'roadmap-screen');
    // Scroll to current chapter when going back
    scrollToChapter(appState.currentChapter + 1);
    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

// ===== CALCULATE RESULTS =====
function calculateResults() {
    // Sum up all the years from answers
    // Each answer adds 0, 2, or 5 years
    const totalYears = appState.answers.reduce((sum, answer) => sum + answer.years, 0);

    // Biological age = calendar age + total years from all answers
    appState.biologicalAge = appState.calendarAge + totalYears;

    document.getElementById('calendarAgeDisplay').textContent = appState.calendarAge;
    document.getElementById('bioAgeDisplay').textContent = appState.biologicalAge;

    const diff = appState.biologicalAge - appState.calendarAge;
    let resultText = '';
    let videoUrl = '';

    // Determine video and text based on age difference
    if (diff >= 15) {
        // ⚫️ Биологический возраст +15–20 лет
        videoUrl = 'https://storage.daniillepekhin.com/Regina/bioageapp/3333.mp4';
        resultText = `Твой организм старше календарного на <strong>15–20 лет</strong>.
Это значит, что тело уже живёт в энергетических долгах.

Где теряется ресурс:
— хроническая усталость не проходит даже после сна или отдыха;
— кожа, волосы и тело стареют заметно быстрее — это отражение внутреннего износа;
— нервная система на пределе, любое напряжение ощущается как перегруз;
— иммунитет снижен, тело чаще даёт сбои.

⚠️ Это сигнал: организм не справляется, и дальше разница между паспортным и биологическим возрастом будет только расти.`;
    } else if (diff >= 10) {
        // 🔴 Биологический возраст +10–12 лет
        videoUrl = 'https://storage.daniillepekhin.com/Regina/bioageapp/2222.mp4';
        resultText = `Твой организм живёт в ускоренном ритме — биологический возраст выше календарного на <strong>10–12 лет</strong>.

Где теряется ресурс:
— стресс и тревожность не отпускают даже ночью, из-за этого сон не восстанавливает тело;
— пульс чаще повышен, сердце работает с перегрузкой;
— гормональный фон и обмен веществ начинают давать сбои (лишний вес, слабый иммунитет, упадок сил).

⚠️ Тело уже в режиме «аварийного ресурса». Ты можешь внешне справляться, но внутренние резервы быстро сгорают.`;
    } else if (diff >= 5) {
        // 🟠 Биологический возраст +5–7 лет
        videoUrl = 'https://storage.daniillepekhin.com/Regina/bioageapp/1111.mp4';
        resultText = `Твоё тело уже старше календаря на <strong>5–7 лет</strong>.
Это значит, что энергия уходит быстрее, чем восстанавливается.

Где теряется ресурс:
— сон становится менее глубоким, ты просыпаешься не полностью отдохнувшей;
— нервная система в постоянном напряжении, даже когда внешне всё спокойно;
— кожа и волосы теряют свежесть раньше, чем должны.

Сейчас организм ещё держится, но биологический возраст уже убегает вперёд.
⚠️ Если оставить всё как есть, через год-два прибавится ещё +5 лет сверху.`;
    } else {
        // Default for lower differences
        videoUrl = 'https://storage.daniillepekhin.com/Regina/bioageapp/1111.mp4';
        resultText = `Твоё тело уже старше календаря на <strong>${diff} лет</strong>.
Это значит, что энергия уходит быстрее, чем восстанавливается.

Сейчас организм ещё держится, но есть возможность улучшить своё состояние и вернуть энергию.`;
    }

    // Set video
    const videoElement = document.getElementById('resultsVideo');
    if (videoElement && videoUrl) {
        videoElement.src = videoUrl;
        videoElement.style.display = 'block';
        console.log('Loading results video:', videoUrl);

        // Unmute and play after a short delay
        setTimeout(() => {
            videoElement.muted = false;
            videoElement.play().catch(err => {
                console.log('Autoplay prevented:', err);
            });
        }, 150);
    }

    document.getElementById('bioAgeDescription').innerHTML = resultText;
}

function showNumerology() {
    const numType = appState.numerologyType;
    document.getElementById('numerologyNumberDisplay').textContent = numType;

    // Получаем описание и форматируем его
    const description = numerologyDescriptions[numType];
    const firstSentence = description.split('.')[0];
    document.getElementById('numerologyDescriptionText').innerHTML = `<strong>${firstSentence}.</strong> ${description.substring(firstSentence.length + 1)}`;

    // Load the correct numerology video
    const numerologyVideo = document.getElementById('numerologyVideo');
    const videoUrl = numerologyVideos[numType];
    if (numerologyVideo && videoUrl) {
        numerologyVideo.src = videoUrl;
        numerologyVideo.load();
    }

    // Send end bot statistics
    sendEndBotStatistics();

    flipPage('bioage-result-screen', 'numerology-screen');

    // Unmute numerology video after page transition
    setTimeout(() => {
        if (numerologyVideo && numerologyVideo.src) {
            numerologyVideo.muted = false;
            numerologyVideo.play().catch(e => console.log('Numerology video play failed:', e));
        }
    }, 150);

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

function showSolution() {
    flipPage('numerology-screen', 'tool-screen');

    if (tg) tg.HapticFeedback?.impactOccurred('light');
}

function orderTool() {
    // Navigate to premium offer screen
    const toolScreen = document.getElementById('tool-screen');
    const premiumScreen = document.getElementById('premium-screen');

    toolScreen.classList.remove('active');
    premiumScreen.classList.add('active');

    if (tg) tg.HapticFeedback?.impactOccurred('medium');
}

function orderRing() {
    if (tg) {
        tg.openLink('https://ishodnyi-kod.com/smartring');
    } else {
        window.open('https://ishodnyi-kod.com/smartring', '_blank');
    }
}

function getPremiumAccess() {
    // Navigate to KOD Space screen
    const premiumScreen = document.getElementById('premium-screen');
    const kodSpaceScreen = document.getElementById('kod-space-screen');

    premiumScreen.classList.remove('active');
    kodSpaceScreen.classList.add('active');

    // Play KOD video with sound
    setTimeout(() => {
        const kodVideo = kodSpaceScreen.querySelector('.kod-video');
        if (kodVideo) {
            kodVideo.load(); // Force reload
            kodVideo.muted = true;
            kodVideo.play().catch(e => console.log('KOD video play failed:', e));

            // Unmute after a short delay
            setTimeout(() => {
                kodVideo.muted = false;
            }, 100);
        }
    }, 100);

    if (tg) tg.HapticFeedback?.impactOccurred('medium');
}

function goToOctoberClub() {
    // Navigate from KOD Space to October Club screen
    const kodSpaceScreen = document.getElementById('kod-space-screen');
    const octoberScreen = document.getElementById('october-club-screen');

    // Stop KOD video
    const kodVideo = kodSpaceScreen.querySelector('.kod-video');
    if (kodVideo) {
        kodVideo.pause();
        kodVideo.muted = true;
        kodVideo.currentTime = 0;
    }

    kodSpaceScreen.classList.remove('active');
    octoberScreen.classList.add('active');

    if (tg) tg.HapticFeedback?.impactOccurred('medium');
}

function startTrial() {
    // Get UTM parameters from current URL
    const urlParams = new URLSearchParams(window.location.search);
    const utmParams = new URLSearchParams();

    // Copy all UTM and tracking parameters
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'source', 'referrer'].forEach(param => {
        const value = urlParams.get(param);
        if (value) {
            utmParams.append(param, value);
        }
    });

    // Build final URL with UTM parameters
    const baseUrl = 'https://ishodnyi-kod.com/codewomensite';
    const finalUrl = utmParams.toString() ? `${baseUrl}?${utmParams.toString()}` : baseUrl;

    // Open trial subscription link
    if (tg) {
        tg.openLink(finalUrl);
    } else {
        window.open(finalUrl, '_blank');
    }

    if (tg) tg.HapticFeedback?.impactOccurred('medium');
}

// ===== UTILITIES =====
function flipPage(fromId, toId) {
    const fromPage = document.getElementById(fromId);
    const toPage = document.getElementById(toId);

    console.log('Flipping from', fromId, 'to', toId);

    // Pause all videos on the page we're leaving
    const videosOnFromPage = fromPage.querySelectorAll('video');
    console.log('Found videos on from page:', videosOnFromPage.length);
    videosOnFromPage.forEach(video => {
        console.log('Pausing video:', video.id);
        video.pause();
        video.muted = true;
        video.currentTime = 0;
    });

    // Also pause all videos globally to be safe
    document.querySelectorAll('video').forEach(video => {
        if (!toPage.contains(video)) {
            video.pause();
            video.muted = true;
        }
    });

    fromPage.classList.remove('active');

    setTimeout(() => {
        toPage.classList.add('active');
        // Scroll to top of new page
        toPage.scrollTop = 0;
    }, 100);
}

function calculateNumerology(day) {
    // Берём только день рождения и сводим к однозначному числу
    let sum = day;

    while (sum > 9) {
        sum = sum.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
    }

    return sum;
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);

    if (tg) tg.HapticFeedback?.notificationOccurred('warning');
}

// ===== VIDEO OPTIMIZATION =====
// Add loading handlers to all videos for better UX
function setupVideoOptimizations() {
    const videos = document.querySelectorAll('video');

    videos.forEach(video => {
        // Show loading state
        video.addEventListener('loadstart', () => {
            video.style.opacity = '0.7';
        });

        // Ready to play
        video.addEventListener('canplay', () => {
            video.style.opacity = '1';
        });

        // Handle errors
        video.addEventListener('error', (e) => {
            console.error('Video load error:', video.src, e);
        });

        // Keep connection alive for better streaming
        video.addEventListener('waiting', () => {
            console.log('Video buffering:', video.src);
        });
    });
}

// ===== INITIALIZE ON LOAD =====
window.addEventListener('DOMContentLoaded', () => {
    init();
    setupVideoOptimizations();
});

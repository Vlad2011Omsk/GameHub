const reviewsData = [
    {
        id: 1,
        gameTitle: "Cyberpunk 2077",
        author: "Vimhix",
        rating: 4.5,
        content: "Отличная RPG с потрясающим визуальным стилем, но технические проблемы портят впечатление.",
        date: "10.03.2024"
    },
    {
        id: 2,
        gameTitle: "Elden Ring",
        author: "Frez1k",
        rating: 5.0,
        content: "Шедевр от FromSoftware! Огромный мир, сложные бои и захватывающий сюжет.",
        date: "26.11.2025"
    },
    {
        id: 3,
        gameTitle: "The Witcher 3",
        author: "AndreyPL",
        rating: 4.8,
        content: "Атмосферный The Witcher 3! Продуманный сюжет, сложные загадки, а также невыероятно огромный мир.",
        date: "02.04.2026"
    },
    {
        id: 4,
        gameTitle: "Baldur’s Gate 3",
        author: "SpellCaster92",
        rating: 5,
        content: "Глубокая RPG с невероятным уровнем свободы выбора. Каждый диалог и решение ощущаются значимыми. Просто шедевр!",
        date: "05.04.2024"
    },
    {
        id: 5,
        gameTitle: "Horizon Zero Dawn",
        author: "WindRunner88",
        rating: 4.7,
        content: "Потрясающая графика и интересный мир с механическими зверями. Сюжет захватывает с первых минут, но боевая система местами кажется однообразной.",
        date: "12.04.2024"
    },
    {
        id: 6,
        gameTitle: "Skyrim",
        author: "DragonSoul42",
        rating: 4.9,
        content: "Классика, которая не стареет. Десятки часов пролетают незаметно — каждый уголок мира хочется исследовать. Моддинг продлевает жизнь игре на годы.",
        date: "25.03.2024"
    },
    {
        id: 7,
        gameTitle: "Resident Evil 4 Remake",
        author: "FearlessGamer",
        rating: 4.8,
        content: "Ремейк превзошёл ожидания: графика потрясающая, геймплей динамичный. Но некоторые изменения в сюжете могли бы быть и поудачнее.",
        date: "01.04.2024"
    },
    {
        id: 8,
        gameTitle: "Red Dead Redemption 2",
        author: "CowboyJack23",
        rating: 5,
        content: "Лучший вестерн в истории видеоигр. Проработка мира и персонажей невероятна. Даже спустя 100 часов есть что исследовать и открывать.",
        date: "18.03.2024"
    },
    {
        id: 9,
        gameTitle: "Starfield",
        author: "CosmicDreamer",
        rating: 4.4,
        content: "Масштабный космос, но чувствуется нехватка «изюминки». Геймплей местами монотонный, хотя визуальная составляющая впечатляет.",
        date: "30.03.2024"
    },
    {
        id: 10,
        gameTitle: "God of War (2018)",
        author: "RagnarokBringer",
        rating: 4.9,
        content: "Мощная история, эпичные бои и потрясающая атмосфера скандинавской мифологии. Камера «одним дублем» добавляет погружения. Однозначно must‑play.",
        date: "07.04.2024"
    }
];

document.addEventListener('DOMContentLoaded', function () {
    loadReviews();
});

function loadReviews() {
    const container = document.getElementById('reviewsList');
    reviewsData.forEach(review => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <h3>${review.gameTitle}</h3>
            <p><strong>Автор:</strong> ${review.author}</p>
            <p><strong>Рейтинг:</strong> ${review.rating}/5</p>
            <p><strong>Дата:</strong> ${review.date}</p>
            <p>${review.content}</p>
        `;
        container.appendChild(card);
    });
}
const newsData = [
    {
        id: 1,
        title: "Анонс новой части Assassin's Creed",
        date: "15.03.2024",
        image: "images/backgrounds/assassin-creed.jpg",
        content: "Ubisoft анонсировала новую часть культовой серии Assassin’s Creed с открытым миром в средневековой Японии. Действие развернётся в период Сэнгоку (эпоха воюющих провинций, XVI век) — время междоусобных войн, самураев и ниндзя. Игроков ждёт аутентичная атмосфера феодальной Японии, новые механики скрытного прохождения и масштабные сражения."
    },
    {
        id: 2,
        title: "Релиз Starfield отложен",
        date: "10.03.2024",
        image: "images/backgrounds/starfield.jpg",
        content: "Компания Bethesda официально объявила о переносе даты выхода своей предстоящей игры на конец 2026 года. Решение принято для дополнительной доработки проекта и обеспечения высокого качества финального продукта."
    },
    {
        id: 3,
        title: "Обновление для Valorant",
        date: "05.03.2024",
        image: "images/backgrounds/valorant.jpg",
        content: "Riot Games представила масштабное обновление для тактического шутера Valorant. В игре появился новый агент класса «Страж» и уникальная карта «Abyss» с нестандартной механикой."
    },
    {
        id: 4,
        title: "Анонс ремейка Max Payne 1 и 2",
        date: "апрель 2026 года",
        image: "images/backgrounds/max-payne.jpg",
        content: "Remedy Entertainment и Rockstar Games анонсировали ремейк игр Max Payne 1 & 2. Проект объединит обе части в один игровой опыт с обновлённой графикой, переработаными кат-сценами и диалогами. Основная сюжетная линия о полицейском Максе Пейне, который мстит за убийство семьи, останется неизменной, но получит дополнительные детали"
    },
    {
        id: 5,
        title: "Релиз Resident Evil 9 (Requiem)",
        date: "27.02.2026",
        image: "images/backgrounds/resident-evil.jpg",
        content: "Remedy Entertainment и Rockstar Games анонсировали ремейк игр Max Payne 1 & 2. Проект объединит обе части в один игровой опыт с обновлённой графикой, переработаными кат-сценами и диалогами. Основная сюжетная линия о полицейском Максе Пейне, который мстит за убийство семьи, останется неизменной, но получит дополнительные детали"
    },
    {
        id: 6,
        title: "Выход Subnautica 2 в раннем доступе",
        date: "конец 2026 года",
        image: "images/backgrounds/subnautica2.jpg",
        content: "Подводный симулятор выживания Subnautica 2 выйдет в раннем доступе на ПК и Xbox Series X/S. Игра поддерживает кооператив до четырёх человек и разработана на движке Unreal Engine 5"
    },
    {
        id: 7,
        title: "Запуск The Dark Pictures Anthology: Directive 8020",
        date: "первая половина 2026 года",
        image: "images/backgrounds/the-dark-pictures-anthology.jpg",
        content: "Вышла новая часть антологии интерактивного кино The Dark Pictures Anthology. Игроки управляют экипажем из пяти астронавтов корабля «Кассиопея», который после аварийной посадки на далёкой планете сталкивается не только с выживанием, но и с паранойей: среди них может скрываться чужой, способный копировать внешность любого члена команды"
    },
    {
        id: 8,
        title: "Релиз Pragmata",
        date: "24.04.2026",
        image: "images/backgrounds/pragmata.jpg",
        content: "Capcom выпустила оригинальный проект Pragmata, не связанный с Resident Evil, Monster Hunter и Street Fighter. Действие происходит на лунной исследовательской станции, захваченной враждебным ИИ. Игроки управляют космонавтом Хью и андроидом Дианой, которые пытаются покинуть станцию и вернуться на Землю. Это научно-фантастический экшен от третьего лица с одновременным управлением двумя героями"
    }
];

document.addEventListener('DOMContentLoaded', function () {
    loadFullNews();
});

function loadFullNews() {
    const container = document.getElementById('fullNewsList');
    newsData.forEach(news => {
        const card = document.createElement('div');
        card.className = 'news-card full';
        card.innerHTML = `
            <img src="${news.image}" alt="${news.title}" class="news-image">
            <div class="news-content">
                <h2>${news.title}</h2>
                <p class="news-date">${news.date}</p>
                <p>${news.content}</p>
                <button class="read-more-btn" onclick="readFullArticle(${news.id})">Читать полностью</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function readFullArticle(newsId) {
    const news = newsData.find(n => n.id === newsId);
    if (news) {
        alert(`Полная статья: ${news.title}\n\n${news.content}`);
    }
}
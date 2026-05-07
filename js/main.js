// Данные для сайта
const gamesData = [
  {
    id: 1,
    title: "Cyberpunk 2077",
    genre: "RPG, Action",
    rating: 4.8,
    image: "images/heroes/cyberpunk.jpg",
    description: "Футуристический мир киберпанка с глубочайшим сюжетом"
  },
  {
    id: 2,
    title: "Elden Ring",
    genre: "Action RPG",
    rating: 4.9,
    image: "images/heroes/elden-ring.jpg",
    description: "Эпическое приключение в мрачном фэнтези‑мире"
  },
  {
    id: 3,
    title: "The Witcher 3",
    genre: "RPG",
    rating: 5.0,
    image: "images/heroes/witcher.jpg",
    description: "Легендарная RPG с огромным открытым миром"
  },
  {
    id: 4,
    title: "Horizon Forbidden West",
    genre: "Action, Adventure",
    rating: 4.7,
    image: "images/heroes/horizon.jpg",
    description: "Постапокалиптический мир с механическими зверями"
  },
];

const newsData = [
  {
    id: 1,
    title: "Анонс новой части Assassin's Creed",
    date: "15.03.2024",
    image: "images/backgrounds/assassin-creed.jpg",
    content: "Ubisoft анонсировала новую часть культовой серии с открытым миром в средневековой Японии"
  },
  {
    id: 2,
    title: "Релиз Starfield отложен",
    date: "10.03.2024",
    image: "images/backgrounds/starfield.jpg",
    content: "Bethesda сообщила о переносе даты релиза на конец года для доработки игры"
  },
  {
    id: 3,
    title: "Обновление для Valorant",
    date: "05.03.2024",
    image: "images/backgrounds/valorant.jpg",
    content: "Riot Games выпустила крупное обновление с новым агентом и картой"
  }
];

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
  initHeroSlider();
  loadFeaturedGames();
  loadLatestNews();
  setupNavigation();
  setupUserMenu();
});

// Слайдер на главной странице
function initHeroSlider() {
  const slider = document.querySelector('.hero-slider');
  const slides = [
  ];

  slides.forEach((slide, index) => {
    const slideElement = document.createElement('div');
    slideElement.className = `slide ${index === 0 ? 'active' : ''}`;
    slideElement.style.backgroundImage = `url('${slide.image}')`;
    slideElement.innerHTML = `<h2>${slide.title}</h2>`;
    slider.appendChild(slideElement);
  });

  setInterval(() => {
    const currentSlide = document.querySelector('.slide.active');
    const nextSlide = currentSlide.nextElementSibling || document.querySelector('.slide:first-child');
    currentSlide.classList.remove('active');
    nextSlide.classList.add('active');
  }, 5000);
}

// Загрузка популярных игр
function loadFeaturedGames() {
  const container = document.getElementById('featuredGames');
  gamesData.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="game-image">
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-genre">${game.genre}</p>
                <div class="game-rating">Рейтинг: ${game.rating}/5</div>
                <p>${game.description}</p>
            </div>
        `;
    container.appendChild(card);
  });
}

// Загрузка последних новостей
function loadLatestNews() {
  const container = document.getElementById('latestNews');
  newsData.forEach(news => {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
            <img src="${news.image}" alt="${news.title}" class="news-image">
            <div class="news-content">
                <h3 class="news-title">${news.title}</h3>
                <p class="news-date">${news.date}</p>
                <p>${news.content}</p>
            </div>
        `;
    container.appendChild(card);
  });
}

// Настройка навигации
function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-list a');
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      // Здесь можно добавить логику загрузки страниц без перезагрузки
      console.log('Переход на:', this.getAttribute('href'));
    });
  });
}




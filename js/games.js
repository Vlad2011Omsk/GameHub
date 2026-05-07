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
  {
    id: 5,
    title: "Deus Ex: Human Revolution",
    genre: "RPG, Stealth‑Action",
    rating: 4.7,
    image: "images/heroes/deus-ex.jpg",
    description: "Возможность прокачки персонажа и нелинейного прохождения: можно решать задачи силой, хитростью или дипломатией"
  },
  {
    id: 6,
    title: "Ghostrunner",
    genre: "Action, Platformer",
    rating: 4.5,
    image: "images/heroes/ghostrunner.jpg",
    description: "Динамичный экшен с видом от первого лица в неоновом киберпанк‑мире. Сверхбыстрые бои с механикой «одного удара — одна смерть», паркур и футуристические локации"
  },
  {
    id: 7,
    title: "Observer: System Redux",
    genre: "Psychological Horror, Adventure",
    rating: 4.4,
    image: "images/heroes/observer.jpg",
    description: "Киберпанк‑детектив с элементами хоррора. Вы играете за детектива, который взламывает сознание людей, чтобы расследовать преступления. Мрачная атмосфера нуара и футуризма"
  },
  {
    id: 8,
    title: "Ruiner",
    genre: "Top‑Down Shooter, Action",
    rating: 4.3,
    image: "images/heroes/ruiner.jpg",
    description: "Изометрический шутер в агрессивном киберпанк‑сеттинге. Быстрый геймплей, прокачка персонажа, множество оружия и аугментаций"
  },
  {
    id: 9,
    title: "Disco Elysium",
    genre: "RPG, Detective",
    rating: 4.9,
    image: "images/heroes/disco-elysium.jpg",
    description: "Необычная RPG без боёв в стиле «укажи и щёлкни» с упором на диалоги, выборы и исследование мира. Глубокий нарратив, уникальный визуальный стиль и свобода решений"
  },
  {
    id: 10,
    title: "Cloudpunk",
    genre: "Adventure, Open-World",
    rating: 4.2,
    image: "images/heroes/cloudpunk.jpg",
    description: "Атмосферное приключение в огромном неоновом мегаполисе Нивалис. Вы играете за курьера, исследующего город с высоты летающего автомобиля. Акцент на истории, персонажах и визуальной эстетике"
  },
  {
    id: 11,
    title: "Detroit: Become Human",
    genre: "Interactive Drama, Adventure",
    rating: 4.6,
    image: "images/heroes/detroit.jpg",
    description: "Интерактивное кино в мире, где андроиды почти неотличимы от людей. Сюжет зависит от ваших решений, а темы затрагивают свободу воли, этику и природу человечности"
  },
  {
    id: 12,
    title: "Shadowrun Returns",
    genre: "RPG, Turn‑Based Strategy",
    rating: 4.4,
    image: "images/heroes/shadowrun-returns.jpg",
    description: "Тактическая RPG, сочетающая киберпанк и фэнтези. Магия, эльфы, орки и хакеры сосуществуют в одном мире. Пошаговые бои, глубокий сюжет и свобода выбора стиля прохождения"
  },
  {
    id: 13,
    title: "Baldur’s Gate 3",
    genre: "RPG",
    rating: 5,
    image: "images/heroes/baldurs-gate.jpg",
    description: "Пошаговые бои, нелинейный сюжет и сложные моральные выборы. Свобода решений и их последствий напоминает «Ведьмака»"
  },
  {
    id: 14,
    title: "Skyrim",
    genre: "RPG, Open-World",
    rating: 4.9,
    image: "images/heroes/skyrim.jpg",
    description: "Масштабная фэнтезийная RPG с огромным открытым миром. Свобода действий, богатый лор и множество квестов — как основных, так и побочных. Игра, в которой можно провести сотни часов"
  },
  {
    id: 15,
    title: "Dragon Age: Inquisition",
    genre: "RPG",
    rating: 4.7,
    image: "images/heroes/dragon-age.jpg",
    description: "Эпическая фэнтези‑RPG с политическими интригами и влиянием решений на сюжет. Вы возглавляете Инквизицию, чтобы восстановить порядок в охваченном хаосом мире"
  },
  {
    id: 16,
    title: "Kingdom Come: Deliverance",
    genre: "RPG, реалистичный средневековый сеттинг",
    rating: 4.6,
    image: "images/heroes/kingdom-come.jpg",
    description: "Историческая RPG без магии, с упором на реализм. Игра за сына кузнеца в средневековой Богемии. Сложная боевая система, внимание к деталям и последствия решений"
  },
  {
    id: 17,
    title: "Middle‑earth: Shadow of War",
    genre: "RPG, Action",
    rating: 4.5,
    image: "images/heroes/middle‑earth.jpg",
    description: "Игра во вселенной «Властелина колец». Динамичная боевая система в духе Batman: Arkham, уникальная система Nemesis (враги запоминают встречи с героем) и мрачная атмосфера Средиземья"
  },
  {
    id: 18,
    title: "GreedFall",
    genre: "RPG, Fantasy",
    rating: 4.3,
    image: "images/heroes/greedfall.jpg",
    description: "Смесь фэнтези и эстетики XVII века. Вы прибываете на таинственный остров, где магия и технологии сосуществуют. Дипломатия, интриги и выбор стороны в конфликте влияют на финал"
  },
  {
    id: 19,
    title: "Divinity: Original Sin II",
    genre: "Партийная RPG",
    rating: 4.9,
    image: "images/heroes/divinity.jpg",
    description: "Пошаговые бои, нелинейный сюжет и возможность играть в кооперативе. Мир Ривеллона полон квестов и возможностей отыгрыша. Свобода выбора и последствия решений — ключевые черты игры"
  }
];

document.addEventListener('DOMContentLoaded', function () {
  loadAllGames();

  // Фильтры и поиск
  document.getElementById('genreFilter').addEventListener('change', filterGames);
  document.getElementById('searchGames').addEventListener('input', searchGames);
});

function loadAllGames() {
  const container = document.getElementById('allGames');
  container.innerHTML = '';

  gamesData.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.dataset.genre = game.genre.toLowerCase();
    card.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="game-image">
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-genre">${game.genre}</p>
                <div class="game-rating">Рейтинг: ${game.rating}/5</div>
                <p>${game.description}</p>
                <button class="details-btn" onclick="showGameDetails(${game.id})">Подробнее</button>
            </div>
        `;
    container.appendChild(card);
  });
}

function filterGames() {
  const filterValue = document.getElementById('genreFilter').value;
  const cards = document.querySelectorAll('.game-card');

  cards.forEach(card => {
    if (filterValue === 'all' || card.dataset.genre.includes(filterValue)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

function searchGames() {
  const searchTerm = document.getElementById('searchGames').value.toLowerCase();
  const cards = document.querySelectorAll('.game-card');

  cards.forEach(card => {
    const title = card.querySelector('.game-title').textContent.toLowerCase();
    if (title.includes(searchTerm)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

function showGameDetails(gameId) {
  const game = gamesData.find(g => g.id === gameId);
  if (game) {
    alert(`Подробности об игре: ${game.title}\n${game.description}\nРейтинг: ${game.rating}`);
  }
}
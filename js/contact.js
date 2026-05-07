document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('contactForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Здесь будет отправка данных на сервер
        console.log('Форма отправлена:', { name, email, message });

        alert(`Спасибо, ${name}! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.`);

        // Очистка формы после отправки
        document.getElementById('contactForm').reset();
    });
});
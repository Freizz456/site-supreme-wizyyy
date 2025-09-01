        //  Создаем функцию для обновления времени
        function updateTime() {
        const now = new Date(); 

        //  Форматирование даты 1 строка День ; 2 строка Месяц ; 3 строка Год
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0'); // Месяцы начинаются с 0, поэтому +1
        const year = now.getFullYear();

        //  Форматирование времени 1 строка часы; 2 строка Минуты 
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, '0');
        

        const ampm = hours >= 12 ? 'pm' : 'am'; // Определяем 'am' или 'pm'
        hours = hours % 12; // Преобразуем 24-часовой формат в 12-часовой
        hours = hours ? hours : 12; // '0' часов должно быть '12'
        const displayHours = String(hours).padStart(2, '0'); // Добавляем ведущий ноль, если час < 10

        //  Местоположение  
        const location = "LDN";

        //  Собираем полную строку для отображения 
        const formattedDateTime = `${day}.${month}.${year}, ${displayHours}:${minutes}${ampm}, ${location}`;

    
        const dateElement = document.querySelector('.date');
        if (dateElement) {
            dateElement.innerHTML = formattedDateTime;
           }
        }

    // Вызываем функцию один раз сразу, чтобы время отобразилось при загрузке страницы
    updateTime();

    // Устанавливаем интервал для вызова функции каждую секунду (1000 миллисекунд)
    setInterval(updateTime, 1000);



    

    
  // Плавная анимация и переход между страницами 
    document.addEventListener('DOMContentLoaded', function() {
    requestAnimationFrame(() => {
        
        document.body.classList.remove('hidden');
    });

    const pageLinks = document.querySelectorAll('a[href]:not([href^="#"])');
    pageLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetUrl = this.href; 

            if (targetUrl && targetUrl !== window.location.href.split('#')[0] && targetUrl.trim() !== '') {
                e.preventDefault(); 
              
                document.body.classList.add('fade-out');

                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 300); 
            }
        });
    });
});

 
        var modal = document.getElementById("myModal");
        var storeItems = document.querySelectorAll('.stores-item');
        var span = document.getElementsByClassName("close-button")[0];

        // Элементы внутри модального окна, которые будут обновляться
        var modalShopName = document.getElementById('modalShopName');
        var modalShopImage = document.getElementById('modalShopImage');
        var modalShopDescription = document.getElementById('modalShopDescription');

        // Добавляем обработчик клика для каждого stores-item
        storeItems.forEach(function(item) {
            item.onclick = function() {
                // Получаем данные из data-атрибутов кликнутого элемента
                var shopName = this.dataset.shopName;
                var fullDescription = this.dataset.fullDescription;
                var imageUrl = this.dataset.imageUrl;

                // Заполняем модальное окно полученными данными
                modalShopName.textContent = shopName;
                modalShopDescription.textContent = fullDescription;
                modalShopImage.src = imageUrl;
                modalShopImage.alt = "Изображение магазина " + shopName; // Улучшим alt текст

                // Открываем модальное окно
                modal.style.display = "flex"; // Используем flex для центрирования
            };
        });

        // Когда пользователь нажимает на <span> (x), закрываем модальное окно
        span.onclick = function() {
            modal.style.display = "none";
        }

        // Когда пользователь кликает в любом месте за пределами модального окна, закрываем его
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
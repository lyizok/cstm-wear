// Кнопка ADD TO CART: два стани (додано / не додано), повторне натискання повертає назад
(function () {
    'use strict';

    var buttons = document.querySelectorAll('.btn-add');
    var badge = document.querySelector('.cart-count');

    function updateBadge() {
        var count = document.querySelectorAll('.btn-add.is-added').length;
        badge.textContent = count;
        badge.classList.toggle('d-none', count === 0);
    }

    buttons.forEach(function (btn) {
        var name = btn.closest('.product-card').querySelector('.product-title').textContent;
        var text = btn.querySelector('.btn-text');

        btn.addEventListener('click', function () {
            var added = btn.classList.toggle('is-added');

            btn.setAttribute('aria-pressed', added);
            btn.setAttribute('aria-label', (added ? 'Remove ' + name + ' from cart' : 'Add ' + name + ' to cart'));
            text.textContent = added ? 'IN CART' : 'ADD TO CART';

            // перезапуск анімації pop
            btn.classList.remove('pop');
            void btn.offsetWidth;
            btn.classList.add('pop');

            updateBadge();
        });
    });
})();

// Перемикач теми (темна / світла), вибір зберігається в браузері
(function () {
    'use strict';

    var root = document.documentElement;
    var toggle = document.querySelector('.theme-toggle');

    function apply(theme) {
        root.setAttribute('data-bs-theme', theme);
        toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        try { localStorage.setItem('theme', theme); } catch (e) {}
    }

    toggle.addEventListener('click', function () {
        apply(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
    });
})();

// Поява блоків при прокрутці (CSS-клас .reveal додається в index.html)
(function () {
    'use strict';

    var items = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('is-visible'); });
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    items.forEach(function (el) { observer.observe(el); });
})();

// Перевірка форми: телефон лише з цифр (допускається + на початку) та правильної довжини
(function () {
    'use strict';

    var form = document.querySelector('form.row');
    var nameInput = document.getElementById('customer-name');
    var phone = document.getElementById('customer-phone');
    // +380XXXXXXXXX (12 цифр) або 0XXXXXXXXX (10 цифр)
    var PHONE_RE = /^(\+?380\d{9}|0\d{9})$/;

    function cleanPhone() {
        var v = phone.value.replace(/[^\d+]/g, '');                      // прибрати все, крім цифр і +
        var plus = v.charAt(0) === '+' ? '+' : '';
        v = plus + v.replace(/\+/g, '');                                  // + дозволено лише першим символом
        phone.value = v.slice(0, plus ? 13 : 12);
    }

    function showPhone() {
        var bad = !PHONE_RE.test(phone.value);
        phone.classList.toggle('is-invalid', bad);
        phone.setAttribute('aria-invalid', bad);
        return !bad;
    }

    phone.addEventListener('input', function () {
        cleanPhone();
        if (phone.classList.contains('is-invalid')) { showPhone(); }
    });
    phone.addEventListener('blur', function () {
        if (phone.value !== '') { showPhone(); }
    });
    nameInput.addEventListener('input', function () {
        if (nameInput.value.trim() !== '') { nameInput.classList.remove('is-invalid'); }
    });

    form.addEventListener('submit', function (e) {
        var nameOk = nameInput.value.trim() !== '';
        nameInput.classList.toggle('is-invalid', !nameOk);
        var phoneOk = showPhone();
        if (!nameOk || !phoneOk) {
            e.preventDefault();
            (nameOk ? phone : nameInput).focus();
        }
    });
})();

// Телефон і планшет: натискання на картку піднімає її, повторне опускає (кнопка ADD TO CART картку не рухає)
(function () {
    'use strict';

    var touchLayout = window.matchMedia('(hover: none), (max-width: 991.98px)');

    document.querySelectorAll('.product-card').forEach(function (card) {
        card.addEventListener('click', function (e) {
            if (!touchLayout.matches || e.target.closest('.btn-add')) { return; }
            card.classList.toggle('is-lifted');
        });
    });
})();

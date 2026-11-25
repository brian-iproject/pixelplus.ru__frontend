/**
 * Закреплённая кнопка заявки (.fixed-order) на мобильных.
 * Видна, когда первый экран ушёл из вида; без первого экрана — сразу. Тему заявки берёт у кнопки pop-up первого экрана.
 * Высоту кнопки отдаёт в --fixed-order-height (по ней сдвигаются низ страницы и видео-виджет),
 * плашку cookie, прижатую к низу, пропускает под собой через --fixed-order-bottom.
 */
class FixedOrder {
    constructor(el, config = {}) {
        const defaultConfig = {
            hero: '.main-slider',
            heroOrder: '.main-slider .js-order[data-theme]',
            cookie: '.accept-cookie',
            maxWidth: 991.98,
            activeClass: '-is-active',
            bodyClass: '-has-fixed-order',
        };

        this.el = el;
        this.config = Object.assign({}, defaultConfig, config);
        this.media = window.matchMedia(`(max-width: ${this.config.maxWidth}px)`);
        this.heroVisible = false;

        this._copyTheme();
        this._watchHero();
        this._watchCookie();
        this.media.addEventListener('change', () => this._update());
        new ResizeObserver(() => this._update()).observe(this.el);
        this._update();
    }

    // Та же тема заявки, что у кнопки первого экрана; без неё форма выберет тему по адресу страницы
    _copyTheme() {
        const heroOrder = document.querySelector(this.config.heroOrder);
        if (heroOrder) {
            this.el.querySelector('.js-order').dataset.theme = heroOrder.dataset.theme;
        }
    }

    _watchHero() {
        const hero = document.querySelector(this.config.hero);
        if (!hero) {
            return;
        }
        this.heroVisible = true;
        new IntersectionObserver(([entry]) => {
            this.heroVisible = entry.isIntersecting;
            this._update();
        }).observe(hero);
    }

    // Плашка cookie тоже прижата к низу и добавляется скриптом после загрузки — кнопка встаёт над ней
    _watchCookie() {
        this.cookieObserver = new ResizeObserver(() => this._update());
        new MutationObserver(() => {
            const cookie = document.querySelector(this.config.cookie);
            if (cookie !== this.cookie) {
                this.cookie && this.cookieObserver.unobserve(this.cookie);
                this.cookie = cookie;
                cookie && this.cookieObserver.observe(cookie);
                this._update();
            }
        }).observe(document.body, { childList: true });
    }

    _update() {
        const active = this.media.matches && !this.heroVisible;
        const cookieOffset = this.cookie ? Math.max(0, window.innerHeight - this.cookie.getBoundingClientRect().top) : 0;
        const root = document.documentElement.style;

        this.el.classList.toggle(this.config.activeClass, active);
        document.body.classList.toggle(this.config.bodyClass, active);
        root.setProperty('--fixed-order-height', `${this.el.offsetHeight + cookieOffset}px`);
        root.setProperty('--fixed-order-bottom', `${cookieOffset}px`);
    }
}

export default FixedOrder;

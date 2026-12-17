// Лента новостей по годам (блок news-year).
// Под лентой видно начало следующего года (news-year--next). Кнопка __more раскрывает его на месте:
// догружает остальные карточки со страницы года (href кнопки) с параметром feed=Y — тогда сервер отдаёт
// только ленту, без шапки и подвала. Если догрузить не вышло (ошибка, долгий ответ, не тот ответ),
// просто переходим по ссылке.
export default class NewsFeed {
    static TIMEOUT = 8000;

    static init() {
        if (!document.querySelector('[data-news-next]')) return;
        document.addEventListener('click', (event) => NewsFeed.onClick(event));
    }

    static async onClick(event) {
        const link = event.target.closest('[data-news-next]');
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (link.classList.contains('-is-loading')) return;

        const current = link.closest('.news-year');
        const title = current.querySelector('.news-year__title');
        link.classList.add('-is-loading');
        current.setAttribute('aria-busy', 'true');
        try {
            // Год ищем по id заголовка (#news-ГОД), а не по адресу: так вид адреса не важен
            const loaded = await NewsFeed.load(link.href, title.id);
            NewsFeed.reveal(current, loaded);
            link.remove();
            title.focus({preventScroll: true});
        } catch (error) {
            // Снимаем «загрузку» до перехода: по «Назад» браузер может вернуть страницу из кеша как есть,
            // и кнопка с -is-loading перестала бы нажиматься
            link.classList.remove('-is-loading');
            location.href = link.href;
        } finally {
            current.removeAttribute('aria-busy');
        }
    }

    // Секция года из ответа сервера — только раскрытая (без --next), иначе ошибка
    static async load(href, titleId) {
        const url = new URL(href);
        url.searchParams.set('feed', 'Y');
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), NewsFeed.TIMEOUT);
        try {
            const response = await fetch(url, {signal: controller.signal});
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            // После редиректа пришла чужая страница (например, вся лента без feed) — её карточки не годятся
            if (response.redirected) throw new Error('Редирект');
            const page = new DOMParser().parseFromString(await response.text(), 'text/html');
            const loaded = page.getElementById(titleId)?.closest('.news-year');
            if (!loaded || loaded.classList.contains('news-year--next')) throw new Error('Нет секции года');
            return loaded;
        } finally {
            clearTimeout(timer);
        }
    }

    // Раскрываем год на месте. Первые карточки уже на странице — их не трогаем, чтобы ничего не мигало
    // и не сдвигалось, добавляем только остальные (врезки в ячейках без d-grid__item сюда не попадают).
    // Следом ставим начало следующего года — соседнюю секцию из той же ленты ответа
    static reveal(current, loaded) {
        const cards = loaded.querySelectorAll('.d-grid__item');
        if (!cards.length) throw new Error('Нет новостей');
        const grid = current.querySelector('.d-grid');
        const shown = grid.querySelectorAll(':scope > .d-grid__item').length;
        grid.append(...[...cards].slice(shown));
        grid.inert = false;
        current.classList.remove('news-year--next');
        const next = loaded.parentElement?.querySelector(':scope > .news-year--next');
        if (next) current.after(next);
    }
}

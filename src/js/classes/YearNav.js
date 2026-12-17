// Переключатель годов (блок year-nav): выпадающий «Архив» — это details, сам он закрывается только повторным нажатием.
// Закрываем его кликом мимо, уходом фокуса наружу (Tab) и клавишей Esc, если фокус внутри архива
// (фокус тогда возвращается на кнопку «Архив»).
export default class YearNav {
    static init() {
        if (!document.querySelector('.year-nav__archive')) return;

        document.addEventListener('click', (event) => {
            document.querySelectorAll('.year-nav__archive[open]').forEach((archive) => {
                if (!archive.contains(event.target)) archive.open = false;
            });
        });

        // relatedTarget пуст, когда фокус уходит в никуда (клик по пустому месту) — это закроет обработчик click,
        // а клик по пункту списка переводит фокус внутрь details и архив не трогает
        document.addEventListener('focusout', (event) => {
            const archive = event.target.closest?.('.year-nav__archive[open]');
            if (!archive || !event.relatedTarget || archive.contains(event.relatedTarget)) return;
            archive.open = false;
        });

        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape') return;
            const archive = document.activeElement?.closest('.year-nav__archive[open]');
            if (!archive) return;
            archive.open = false;
            archive.querySelector('summary').focus();
        });
    }
}

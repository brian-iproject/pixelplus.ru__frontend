import FlickitySet from './classes/FlickitySet'
import MobileMenu from "./classes/MobileMenu"
import ToggleBlock from "./classes/ToggleBlock"
import Toggle from "./classes/Toggle.js";
import SvgLoad from "./classes/SvgLoad"
import MovingPlaceholder from "./classes/MovingPlaceholder"
import Utils from "./classes/Utils"
import Tabs from "./classes/Tabs"
import AcceptCookie from "./classes/AcceptCookie";
import YtVideoLoad from "./classes/YtVideoLoad";
import VideoLoad from "./classes/VideoLoad";
import DetailsSpoiler from "./classes/DetailsSpoiler.js";
import StoriesVideo from "./classes/StoriesVideo.js";
import AnimateNumber from "./classes/AnimateNumber.js"
import FieldFile from "./classes/FieldFile.js";

import CallToAction from "./classes/CallToAction.js";
import {SimpleDiagramGroup} from "./classes/SimpleDiagram.js";
import Splide from '@splidejs/splide';
import { SplideFilter } from "./classes/Splide/Filter.js"
import LoadScripts from "./classes/LoadScripts.js";
import Like from "./classes/Like.js";
import Calculator from "./classes/Calculator.js";
import Quiz from "./classes/Quiz.js";
import TrafficForecast from "./classes/TrafficForecast.js";
import LockedButton from "./classes/LockedButton.js";
import intlTelInput from 'intl-tel-input';
import { ru } from "intl-tel-input/i18n";
import FieldRange from "./classes/FieldRange.js";
import noUiSlider from 'nouislider/dist/nouislider.mjs';
import wNumb from 'wnumb';
import MultiSelectCheckbox from "./classes/MultiSelectCheckbox.js";
import OfficeMap from "./classes/OfficeMap.js";
import AnchorMenu from "./classes/AnchorMenu.js";
import DonutChart from "./classes/DonutChart.js";
import BarChart from "./classes/BarChart.js";
import FixedOrder from "./classes/FixedOrder.js";
import NewsFeed from "./classes/NewsFeed.js";
import YearNav from "./classes/YearNav.js";

window.pixelplus = {
    Quiz,
    TrafficForecast,
    noUiSlider,
    wNumb,
    intlTelInput,
    intlTelInputI18nRu: ru,
    LockedButton,
    AnimateNumber,
    FieldFile,
    MultiSelectCheckbox,
    Toggle,
    VideoLoad,
    Splide
};

window.pixelplus.initPhoneInputs = function(root) {
    root = root || document;
    const inputsPhone = root.querySelectorAll("[type=tel]:not(.form__input)");
    inputsPhone.forEach(input => {
        intlTelInput(input, {
            i18n: ru,
            placeholderNumberType: 'MOBILE',
            initialCountry: "auto",
            onlyCountries: ['ru', 'by', 'kz', 'am', 'az', 'kg', 'md', 'tj', 'uz', 'ge', 'ua',
                            'us', 'at', 'be', 'bg', 'gb', 'hu', 'de', 'gr', 'dk', 'ie', 'is',
                            'es', 'it', 'lv', 'lt', 'nl', 'no', 'pl', 'pt', 'ro', 'rs', 'sk',
                            'si', 'fi', 'fr', 'hr', 'me', 'cz', 'ch', 'se', 'ee', 'ae'],
            nationalMode: false,
            geoIpLookup: callback => {
                fetch("https://ipapi.co/json")
                    .then(res => res.json())
                    .then(data => callback(data.country_code))
                    .catch(() => callback("ru"));
            },
            loadUtilsOnInit: `https://cdn.jsdelivr.net/npm/intl-tel-input@${intlTelInput.version}/build/js/utils.js`
        });
    });
};

window.pixelplus.initChoices = function(root) {
    root = root || document;
    if (typeof Choices === 'undefined') return;
    root.querySelectorAll('.field-select select').forEach(el => {
        new Choices(el, {
            allowHTML: true,
            placeholder: true,
            placeholderValue: 'Выберите...',
            searchPlaceholderValue: 'Поиск...',
            searchEnabled: !!el.dataset.search,
            itemSelectText: '',
            sorter: function() {}
        });
    });
};

const appnew = {
    filterBlocks: function() {
        const filters = document.querySelectorAll('[data-filter]');
        filters.forEach((item, index, array) => {
            const filterName = item.dataset.filter;
            const block = document.querySelector(`[data-filter-block=${filterName}]`);

            item.addEventListener('click', (e) => {
                // closest — чтобы срабатывал клик по вложенным элементам кнопки (иконка, заголовок плитки)
                const source = e.target.closest('[data-filter-source]');
                if (!source || !item.contains(source)) return;
                const targetName = source.dataset.filterSource;

                const elAll = block.querySelectorAll(`[data-filter-target]`);
                const elShow = block.querySelectorAll(`[data-filter-target*=${targetName}]`)
                item.querySelector('.-is-active').classList.remove('-is-active');
                source.classList.add('-is-active');

                if (targetName === 'all') {
                    elAll.forEach(function (item, index, array) {
                        item.classList.remove('-is-hidden');
                        item.style.visibility = 'visible';
                    });
                } else {
                    elAll.forEach(function (item, index, array) {
                        item.classList.add('-is-hidden');
                    });

                    elShow.forEach(function (item, index, array) {
                        item.classList.remove('-is-hidden');
                        item.style.visibility = 'visible';
                    });
                }

                elShow.forEach((item) => {
                    let flickity = item.querySelector('[data-flickity-options]');
                    if (flickity) {
                        flickity.style.visibility = 'visible';
                        const flkty = this.flickitySet.getFlkty(flickity);
                        flkty.resize();
                    }
                });

                // Splide в скрытой вкладке запускается с нулевой шириной — после показа пересчитываем,
                // иначе не появляются точки и стрелки
                block.querySelectorAll('.splide.carousel').forEach((item) => {
                    if (item.splide && item.offsetWidth > 0) {
                        item.splide.refresh();
                    }
                });

                if (this.flickitySet.isFlickity(block)) {
                    this.flickitySet.destroy(block);
                    this.flickitySet.init(block);

                }
            });
        });
    },

    init: function() {
        Utils.replaceLink('data-href');

        SvgLoad.init((window.location.hostname === 'localhost')?'/images/icons.svg':'/local/templates/pixelplus.ru_2021/images/icons.svg');

        MovingPlaceholder.init('.js-moving-placeholder', 'moving-placeholder');

        ToggleBlock.init('.phones');
        ToggleBlock.init('.header-search');
        ToggleBlock.init('.faq');
        ToggleBlock.init('.main-slider');

        Tabs.init('.address__cities', '.address__address');
        Tabs.init('.phones__regions ul', '.phones__regions-inner');

        CallToAction.init();
        OfficeMap.init();
        SimpleDiagramGroup.init();
        Calculator.init();

        const mainMenu = new MobileMenu('.main-menu', '.page-nav');
        const footerMenu = new MobileMenu('.footer-menu');

        this.filterBlocks();

        this.flickitySet = new FlickitySet('[data-flickity-options]');

        if (typeof WOW !== 'undefined') {
            const wow = new WOW({
                animateClass: 'animate__animated',
                offset: 50,
                mobile: false
            });
            wow.init();
        }

        if (typeof tippy !== 'undefined') {
            tippy('[data-tippy-content]',{
                animation: 'shift-toward',
                theme: 'light',
                allowHTML: true,
                interactive: true
            });
        }

        if (typeof autosize !== 'undefined') {
            autosize(document.querySelectorAll('.form-short textarea'));
        }

        // if (typeof Inputmask !== 'undefined') {
        //     Inputmask({"mask": "+9 (999) 999-99-99", "showMaskOnHover": false}).mask('[type=tel]:not(.form__input)');
        // }

        window.pixelplus.initPhoneInputs(document);
    }
};

document.addEventListener("DOMContentLoaded", function (e) {
    appnew.init();

    // Оформленный select
    window.pixelplus.initChoices(document);

    // Плавный скролл до элемента
    if (typeof MoveTo !== 'undefined') {
        const moveTo = new MoveTo();
        document.querySelectorAll('[data-target]').forEach((item) => {
            moveTo.registerTrigger(item);
        });
    }

    // Якорное меню: подсветка пункта текущего раздела
    if (typeof AnchorMenu !== 'undefined') {
        document.querySelectorAll('.anchor-menu').forEach((el) => {
            new AnchorMenu(el);
        });
    }

    // Круговая диаграмма: связь сегментов и легенды, прорисовка при прокрутке
    if (typeof DonutChart !== 'undefined') {
        document.querySelectorAll('.donut-chart').forEach((el) => {
            new DonutChart(el);
        });
    }

    // Столбчатый график: подсказка у столбца, рост столбцов при прокрутке
    if (typeof BarChart !== 'undefined') {
        document.querySelectorAll('.bar-chart').forEach((el) => {
            new BarChart(el);
        });
    }

    // Подгрузка видео
    // if (typeof YtVideoLoad !== 'undefined') {
    //     document.querySelectorAll('.yt-video').forEach((item) => {
    //         new YtVideoLoad.init(item);
    //     });
    // }

    // Слайдер
    if (typeof Splide !== 'undefined') {
        const mainslider = document.querySelector('.splide.main-slider');
        if (mainslider) {
            new Splide(mainslider, {
                type: 'fade',
                rewind: true,
                autoplay: false,
                interval: 3000,
                speed: 0,
                pauseOnHover: true,
                mediaQuery: 'min',
                perPage: 1,
                autoWidth: false,
                dragMinThreshold: {
                    mouse: 100,
                    touch: 10,
                },
                arrows: true,
                pagination: true,
                arrowPath: 'M15.5387,34.6673a2.20921,2.20921,0,0,1-1.562-3.7729L24.8721,20.0006,13.9767,9.10511A2.20907,2.20907,0,1,1,17.1008,5.981L29.5599,18.4385a2.21446,2.21446,0,0,1,0,3.1241L17.1008,34.0217A2.21276,2.21276,0,0,1,15.5387,34.6673Z',
            }).mount();
        }

        const carouselList = document.querySelectorAll('.splide.carousel');
        if (carouselList.length > 0) {
            carouselList.forEach((item) => {
                item.splide = new Splide(item, {
                    mediaQuery: 'min',
                    gap: 'var(--grid-gutter)',
                    perPage: 1,
                    autoWidth: false,
                    arrows: true,
                    pagination: true,
                    arrowPath: 'M15.5387,34.6673a2.20921,2.20921,0,0,1-1.562-3.7729L24.8721,20.0006,13.9767,9.10511A2.20907,2.20907,0,1,1,17.1008,5.981L29.5599,18.4385a2.21446,2.21446,0,0,1,0,3.1241L17.1008,34.0217A2.21276,2.21276,0,0,1,15.5387,34.6673Z',
                });

                item.splide.mount({
                    SplideFilter,

                    function(Splide, Components, options) {
                        const slides = Components.Elements.slides;
                        const stages = Splide.root.querySelector('.carousel__stages');

                        function mount() {
                            if (stages) {
                                Splide
                                    .on('mounted', () => {
                                        slides.forEach((item, index) => {
                                            const button = document.createElement('button');
                                            button.classList.add('tag');

                                            if (item.classList.contains('is-active')) {
                                                button.classList.add('-is-selected');
                                            }
                                            button.innerText = `${index + 1} этап`;
                                            button.addEventListener('click', () => {
                                                Splide.go(index);

                                            });
                                            stages.append(button);
                                        });
                                    })
                                    .on('inactive', (slide) => {
                                        const button = stages.children[slide.index];
                                        if (button) {
                                            button.classList.remove('-is-selected');
                                        }
                                    })

                                    .on('active', (slide) => {
                                        const button = stages.children[slide.index];
                                        if (button) {
                                            button.classList.add('-is-selected');
                                        }
                                    });
                            }
                        }

                        return {
                            mount,
                        };
                    }
                });
            });
        }
    }

    // Спойлер для элементов details
    if (typeof DetailsSpoiler !== 'undefined') {
        document.querySelectorAll('.details').forEach((el) => {
            new DetailsSpoiler(el);
        });

        document.querySelectorAll('details.faq__item').forEach((el) => {
            new DetailsSpoiler(el, {
                selectors: {
                    button: '.faq__question',
                    content: '.faq__answer'
                }
            });
        });
    }

    // Предупреждение об использовании кук
    if (typeof AcceptCookie !== 'undefined') {
        new AcceptCookie({
            cookie: {
                name: 'ACCEPT_COOKIE'
            },
            showModal: true,
            text: `
                <div>
                    <div class="h3">Пиксель Плюс — агентство без неожиданностей!</div>
                    <p>Наша миссия: помогать бизнесу зарабатывать больше</p>
                    <ol class="list">
                        <li>С 2006 года остались верны своим убеждениям и подходу. Мы помогли 1000+ бизнесам наших клиентов. Наша цель — стать № 1 по лояльности клиентов.</li>
                        <li>Мы используем cookie-файлы для аналитики, чтобы ваше посещение сайта было удобным и персонализированным. Нажимая «Продолжить» или закрывая окно вы соглашаетесь с использованием cookie-файлов и обработку персональных данных с использованием Яндекс Метрики.</li>
                    </ol>
                    <div class="-ta-c"><button class="button button--green" data-fancybox-close="">Продолжить</button></div>
                </div>
            `,
            on: {
                afterClose: () => {
                    if (typeof yaCounter97488884 !== 'undefined') {
                        yaCounter97488884.reachGoal("klick-po-forme");
                    }
                },
                beforeSet: () => {
                    if (typeof LoadScripts !== 'undefined') {
                        new LoadScripts([
                            {
                                html: `<script type="text/javascript">(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)}; m[i].l=1*new Date(); for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }} k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)}) (window, document, "script", "https://cdn.jsdelivr.net/npm/yandex-metrica-watch/tag.js", "ym"); ym(97488884, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true, trackHash:true }); <\/script><noscript><div><img src="https://mc.yandex.ru/watch/97488884" style="position:absolute; left:-9999px;" alt="" /><\/div><\/noscript>`,
                                areaSelector: '#loadCounters'
                            }
                        ],{
                            uaSearchBotCustom: ['PixelTools', 'PixelBot'],
                        });
                    }
                },
                afterSet: () => {
                    if (typeof LoadScripts !== 'undefined') {
                        new LoadScripts([
                            {
                                html: `<script type="text/javascript" > (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)}; m[i].l=1*new Date(); for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }} k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)}) (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym"); ym(11819104, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true, trackHash:true }); </script> <noscript><div><img src="https://mc.yandex.ru/watch/11819104" style="position:absolute; left:-9999px;" alt="" /></div></noscript>`,
                                areaSelector: '#loadCounters'
                            },
                            {
                                html: `<script async src="https://www.googletagmanager.com/gtag/js?id=UA-10559811-1"></script><script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());gtag('config', 'UA-10559811-1');</script>`,
                                areaSelector: '#loadCounters'
                            },
                            {
                                html: `<script async src="https://www.googletagmanager.com/gtag/js?id=G-0RP8TPZEPS"><\/script><script>window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-0RP8TPZEPS');<\/script>`,
                                areaSelector: '#loadCounters'
                            }
                        ],{
                            uaSearchBotCustom: ['PixelTools', 'PixelBot'],
                        });
                    }
                }
            }
        });
    }

    // Лайк
    if (typeof Like !== 'undefined') {
        document.querySelectorAll('.like').forEach((item) => {
            new Like(item, '/local/templates/pixelplus.ru_2021/components/bitrix/news.detail/team/ajax.php');
        });
    }

    // Блокировка повторного клика по кнопке формы
    if (typeof LockedButton !== 'undefined') {
        document.querySelectorAll('form[data-locked-button=true]').forEach((el) => {
            new LockedButton(el, {
                selectors: {
                    button: '.form-short__field .button, button.subscribe-footer__button, .form .form__button',
                }
            });
        })
    }

    // Анимация числовых значений
    if (typeof window.pixelplus.AnimateNumber !== 'undefined') {
        document.querySelectorAll('[data-animate-number]').forEach(el => {
            new window.pixelplus.AnimateNumber(el);
        });

        const paidPartners = document.querySelector('.js-total-paid-partners');
        if (paidPartners) {
            new window.pixelplus.AnimateNumber(paidPartners, {
                locale: 'ru-Ru',
                currency: 'RUB',
                onSetup: (params) => {
                    const startNumber = 9938802,
                        currentDate = new Date(),
                        overNumber = ((currentDate.getFullYear() - 2020) * 12 + (currentDate.getMonth() + 1)) * 150000;
                    params.end = startNumber + overNumber;
                }
            });
        }
    }

    // Input Range
    document.querySelectorAll('.field-range').forEach((item) => {
        //FieldRange.init(item);
    });

    document.querySelectorAll('.stories-video').forEach((item) => {
        new StoriesVideo(item, { useCookie: false });
    });

    // Лента новостей по годам: следующий год раскрывается на месте
    NewsFeed.init();
    // Переключатель годов: «Архив» закрывается кликом мимо и Esc
    YearNav.init();

    // Закреплённая кнопка заявки на мобильных
    document.querySelectorAll('.fixed-order').forEach((el) => {
        new FixedOrder(el);
    });

    if (typeof window.pixelplus.FieldFile !== 'undefined') {
        document.querySelectorAll('.field-file').forEach((el) => {
            new window.pixelplus.FieldFile(el);
        });
    }

    if (typeof window.pixelplus.MultiSelectCheckbox !== 'undefined') {
        document.querySelectorAll('.multiselect').forEach(el => {
            new window.pixelplus.MultiSelectCheckbox(el, {
                target: '#shared-container',
                linkBy: 'id',
                emptyText: null
            })
        });
    }

    if (typeof window.pixelplus.Toggle !== 'undefined') {
        document.querySelectorAll('.award-flag').forEach((el) => {
            new window.pixelplus.Toggle(el, {
                target: el,
                on: {
                    beforeActivate: () => {
                        const currentActive = document.querySelector('.award-flag.-is-active');
                        if (currentActive) {
                            currentActive.classList.remove('-is-active');
                        }
                    }
                }
            });
        });
    }

    if (typeof window.pixelplus.VideoLoad !== 'undefined') {
        document.querySelectorAll('.yt-video').forEach((item) => {
            new window.pixelplus.VideoLoad.init(item);
        });
    }
})

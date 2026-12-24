import Splide from "@splidejs/splide";

export function toursGuides() {
    document.querySelectorAll('[data-guides]').forEach(block => {
        const cards = Array.from(block.querySelectorAll('[data-guide-card]'));
        const thumbs = Array.from(block.querySelectorAll('[data-guide-thumb]'));
        const slider = block.querySelector('[data-slider="toursGuides"]');

        // кнопка нужна, только если текст не помещается в 4 строки
        const updateToggle = card => {
            const text = card.querySelector('[data-guide-text]');
            const btn = card.querySelector('[data-guide-toggle]');

            if (card.hidden || text.classList.contains('open')) return;

            btn.hidden = text.scrollHeight <= text.clientHeight + 1;
        };

        cards.forEach(card => {
            const text = card.querySelector('[data-guide-text]');
            const btn = card.querySelector('[data-guide-toggle]');

            btn.addEventListener('click', () => {
                const isOpen = text.classList.toggle('open');

                btn.classList.toggle('open', isOpen);
                btn.setAttribute('aria-expanded', String(isOpen));
                btn.textContent = isOpen ? 'Свернуть' : 'Читать далее';
            });
        });

        // клик по миниатюре переключает карточку гида
        thumbs.forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                thumbs.forEach((item, i) => {
                    item.classList.toggle('active', i === index);
                    item.setAttribute('aria-pressed', String(i === index));
                });
                cards.forEach((card, i) => {
                    card.hidden = i !== index;
                });
                updateToggle(cards[index]);
            });
        });

        const updateAll = () => cards.forEach(updateToggle);

        updateAll();
        window.addEventListener('resize', updateAll);
        document.fonts?.ready.then(updateAll);

        if (slider && !slider['Splide']) {
            slider['Splide'] = new Splide(slider, {
                fixedWidth: 80,
                perMove: 1,
                omitEnd: true,
                gap: 8,
                focus: 0,
                pagination: false,
                arrows: false,
            });

            slider['Splide'].mount();
        }
    });
}

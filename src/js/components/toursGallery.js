import Splide from "@splidejs/splide";

export function toursGallery() {
    document.querySelectorAll('[data-tour-gallery]').forEach(block => {
        const mainEl = block.querySelector('[data-slider="tourGalleryMain"]');
        const thumbsEl = block.querySelector('[data-slider="tourGalleryThumbs"]');

        if (!mainEl || !thumbsEl || mainEl['Splide']) return;

        const main = new Splide(mainEl, {
            perPage: 1,
            gap: 8,
            rewind: true,
            pagination: false,
            arrows: true,
            arrowPath: 'M16.204 12.396a1 1 0 011.4-.192l5.618 4.267a4.391 4.391 0 010 7.058l-5.617 4.267a1 1 0 11-1.21-1.592l5.617-4.268c1.317-1 1.317-2.872 0-3.872l-5.616-4.268a1 1 0 01-.192-1.4z'
        });

        const thumbs = new Splide(thumbsEl, {
            fixedWidth: 80,
            gap: 8,
            rewind: true,
            pagination: false,
            arrows: false,
            isNavigation: true,
            breakpoints: {
                576: { fixedWidth: 'calc((100% - 32px) / 4.7)' },
            },
        });

        main.sync(thumbs);
        main.mount();
        thumbs.mount();

        mainEl['Splide'] = main;
        thumbsEl['Splide'] = thumbs;
    });
}

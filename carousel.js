const photoButton = document.querySelector('#cv-photo-button');
const photo = document.querySelector('#cv-photo');
const photoStatus = document.querySelector('#cv-photo-status');

const photos = [
    { src: 'assets/images/portree.jpg', alt: 'Taavi Olmeti portree' },
    { src: 'assets/images/portree-2.jpg', alt: 'Portree päikeseprillidega' }
];

let currentPhoto = 0;

photoButton.addEventListener('click', () => {
    currentPhoto = (currentPhoto + 1) % photos.length;
    photo.src = photos[currentPhoto].src;
    photo.alt = photos[currentPhoto].alt;
    photoStatus.textContent = `Pilt ${currentPhoto + 1}/${photos.length}: ${photo.alt}`;
});

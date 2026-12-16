/* Lab 5: JavaScript DOM events, image.width / image.height, mouse navigation. */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // Move a graphical arrow above the link that is hovered or focused.
  const nav = document.querySelector('.top-nav');
  const arrow = nav?.querySelector('.nav-hover-arrow');
  if (nav && arrow) {
    const links = [...nav.querySelectorAll('.nav-menu a')];
    let currentLink = null;

    function showArrow(link) {
      const navBox = nav.getBoundingClientRect();
      const linkBox = link.getBoundingClientRect();
      arrow.style.left = `${linkBox.left - navBox.left + linkBox.width / 2}px`;
      arrow.classList.add('is-visible');
      currentLink = link;
    }
    function hideArrow() {
      arrow.classList.remove('is-visible');
      currentLink = null;
    }
    links.forEach(link => {
      link.addEventListener('mouseenter', () => showArrow(link));
      link.addEventListener('focus', () => showArrow(link));
    });
    nav.addEventListener('mouseleave', hideArrow);
    nav.addEventListener('focusout', event => {
      if (!nav.contains(event.relatedTarget)) hideArrow();
    });
    window.addEventListener('resize', () => {
      if (currentLink) showArrow(currentLink);
    });
  }

  // Magnify an image using its DOM width and height properties.
  const picture = document.getElementById('zoom-target');
  const zoomInfo = document.getElementById('zoom-status');
  if (picture) {
    const originalWidth = Number(picture.getAttribute('width'));
    const originalHeight = Number(picture.getAttribute('height'));
    const captionNormal = zoomInfo?.dataset.normal || '';
    const captionZoom = zoomInfo?.dataset.zoom || '';
    picture.addEventListener('mouseenter', () => {
      picture.width = Math.round(originalWidth * 1.35);
      picture.height = Math.round(originalHeight * 1.35);
      picture.classList.add('is-zoomed');
      if (zoomInfo) zoomInfo.textContent = captionZoom;
    });
    picture.addEventListener('mouseleave', () => {
      picture.width = originalWidth;
      picture.height = originalHeight;
      picture.classList.remove('is-zoomed');
      if (zoomInfo) zoomInfo.textContent = captionNormal;
    });
  }
});

// Галерея: выбор одного изображения из трёх с выводом ниже миниатюр.
document.addEventListener('DOMContentLoaded', () => {
  const choices = document.querySelectorAll('.photo-choice');
  const display = document.getElementById('photo-preview');
  if (!choices.length || !display) return;
  choices.forEach(button => {
    button.addEventListener('click', () => {
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      const figure = document.createElement('figure');
      figure.className = 'selected-photo';
      const image = document.createElement('img');
      image.src = button.dataset.image;
      image.alt = button.dataset.label;
      image.width = 620;
      image.height = 238;
      const caption = document.createElement('figcaption');
      caption.textContent = button.dataset.label;
      figure.append(image, caption);
      display.replaceChildren(figure);
      display.classList.add('has-picture');
    });
  });
});

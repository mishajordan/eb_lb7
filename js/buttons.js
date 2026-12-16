/* Лабораторная работа №6. Реакция элементов button на нажатие. */
'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const status = document.getElementById('action-status');
  const text = document.getElementById('action-status-text');
  const buttons = [...document.querySelectorAll('.button-stage .lab-btn')];
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      text.textContent = `Вы нажали ${button.dataset.buttonName}.`;
      status.classList.add('is-activated');
    });
  });
});

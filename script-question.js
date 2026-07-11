const btnNon = document.getElementById('btn-non');
const btnOui = document.getElementById('btn-oui');

function fuir() {
    btnNon.style.position = 'fixed';
    const x = Math.random() * (window.innerWidth - btnNon.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNon.offsetHeight);
    btnNon.style.left = `${x}px`;
    btnNon.style.top = `${y}px`;
}

btnNon.addEventListener('mouseover', fuir);
btnNon.addEventListener('touchstart', fuir);

btnOui.addEventListener('click', () => {
    window.location.href = 'jeu.html';
});
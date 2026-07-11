const grilleElement = document.getElementById('labyrinthe');
const carte = [
    [0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    [1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 1, 1, 1, 0],
    [0, 1, 1, 0, 1, 0, 0, 0, 1, 0],
    [0, 1, 0, 0, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 1, 1, 0, 0, 0, 0, 3]
];

let joueur = { x: 0, y: 0 };

function dessinerLabyrinthe() {
    grilleElement.innerHTML = '';
    for (let y = 0; y < carte.length; y++) {
        for (let x = 0; x < carte[y].length; x++) {
            const caseDiv = document.createElement('div');
            caseDiv.classList.add('case');
            if (carte[y][x] === 1) caseDiv.classList.add('mur');
            else if (y === joueur.y && x === joueur.x) caseDiv.innerText = '🐱';
            else if (carte[y][x] === 3) caseDiv.innerText = '💖';
            grilleElement.appendChild(caseDiv);
        }
    }
}

function deplacerJoueur(dx, dy) {
    const nouveauX = joueur.x + dx;
    const nouveauY = joueur.y + dy;

    if (nouveauY >= 0 && nouveauY < carte.length && nouveauX >= 0 && nouveauX < carte[0].length && carte[nouveauY][nouveauX] !== 1) {
        joueur.x = nouveauX;
        joueur.y = nouveauY;
        dessinerLabyrinthe();

        if (carte[nouveauY][nouveauX] === 3) {
            setTimeout(() => {
                window.location.href = 'coeur.html';
            }, 300);
        }
    }
}

window.addEventListener('keydown', (e) => {
    if(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.key) > -1) e.preventDefault();
    if (e.key === 'ArrowUp') deplacerJoueur(0, -1);
    if (e.key === 'ArrowDown') deplacerJoueur(0, 1);
    if (e.key === 'ArrowLeft') deplacerJoueur(-1, 0);
    if (e.key === 'ArrowRight') deplacerJoueur(1, 0);
});

dessinerLabyrinthe();

const container = document.getElementById('gameConteiner');
const player = document.getElementById('player');
container.addEventListener('click', function(event){
    chutarBolaParaOMouse(event);
});
function chutarBolaParaOMouse(event) {
    const novaBola = document.createElement('div');
    novaBola.classList.add('bola');
    const playerStyle = window.getComputedStyle(player);
    const playerLeft = parseInt(playerStyle.left) + parseInt(playerStyle.width) - 40;
    const playerBottom = parseInt(playerStyle.bottom) + parseInt(playerStyle.height) - 70;
    let bolaX = playerLeft;
    let bolaY = playerBottom;
    novaBola.style.left = bolaX + 'px';
    novaBola.style.bottom = bolaY + 'px';
    container.appendChild(novaBola);
    const rect = container.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = rect.height - (event.clientY - rect.top);
    const deltaX = mouseX - playerLeft;
    const deltaY = mouseY - playerBottom;
    const distancia = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const velocidade = 12;
    const velocidadeX = (deltaX / distancia) * velocidade;
    const velocidadeY = (deltaY / distancia) * velocidade;
    function mover () {
        bolaX += velocidadeX;
        bolaY += velocidadeY;
        novaBola.style.left = bolaX + 'px';
        novaBola.style.bottom = bolaY + 'px';
        if (bolaX > 600 || bolaX < 0 || bolaY > 400 || bolaY < 0) {
            novaBola.remove();
        } else {
            requestAnimationFrame(mover);
        }
    } 
    requestAnimationFrame(mover);
}
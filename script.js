const boton = document.getElementById('yesBtn');

const contenidoInicial = document.getElementById('contenido-inicial');
const premioFlores = document.getElementById('premio-flores');

let intentos = 0;
const intentosNecesarios = 10; // El botón se escapará 10 veces

// Move el botón
function escapar(e) {
    
    if (intentos < intentosNecesarios) {
        // evita que el toque en el móvil haga "click"
        if(e) e.preventDefault(); 
        
        // botón posición fija para que se mueva libre
        boton.style.position = 'fixed';
        
    
        const x = Math.random() * (window.innerWidth - boton.offsetWidth - 20);
        const y = Math.random() * (window.innerHeight - boton.offsetHeight - 20);

        boton.style.left = Math.max(10, x) + 'px';
        boton.style.top = Math.max(10, y) + 'px';
        
        intentos++;
        console.log("Intento número: " + intentos);
    }
}

// mostrar el regalo
function mostrarRegalo() {
    // Solo mostramos el regalo si ya ha intentado las veces necesarias
    if (intentos >= intentosNecesarios) {
        
        // 1. Ocultamos lo anterior
        if(contenidoInicial) {
            contenidoInicial.style.display = 'none'; 
        }
        boton.style.display = 'none';            

        // 2. Mostramos el premio 
        premioFlores.style.display = 'flex';    
        
        // 3. video y PLAY automáticamente
        const video = document.getElementById('mi-video');
        if (video) {
            video.play().catch(error => {
                console.log("El navegador bloqueó el autoplay, no pasa nada, tiene controles.");
            });
        }
    }
}

// --- EVENTOS ---

// 1. Para PC: el mouse pasa por encima
boton.addEventListener('mouseover', escapar);

// 2. Para MÓVIL: el dedo toca la pantalla (antes de levantar el dedo)
boton.addEventListener('touchstart', escapar, { passive: false });

// 3. El Click final:funciona si ya se escapó las veces necesarias
boton.addEventListener('click', mostrarRegalo);
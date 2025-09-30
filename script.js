document.getElementById('boton-revelar').addEventListener('click', function() {
    // Oculta la pantalla inicial
    document.getElementById('contenedor-inicial').style.display = 'none';
    
    // Muestra la sorpresa
    const contenedorSorpresa = document.getElementById('contenedor-sorpresa');
    contenedorSorpresa.classList.remove('oculto');
    
    // Reproduce el audio descargado
    const musica = document.getElementById('musica-fondo');
    musica.play()
          .catch(error => console.error('Error al reproducir el audio:', error));

    // --- MENSAJE SINCERO Y CURSI (5 a 7 líneas) ---
    
    const textoMensaje = 
        "Mi amor, aunque la tecnología nos acorte el mundo," +
        "\\nmi corazón no se acostumbra a esta distancia." +
        "\\n" +
        "\\nTe extraño con una fuerza que me desarma." +
        "\\nTu risa me hace falta, tu presencia me hace falta, todo tú me haces falta." +
        "\\n" +
        "\\nSabes que te amo y que no hay día que no ruegue por tenerte cerca." +
        "\\nEres mi único hogar y necesito volver a él pronto. 💖";

    // Dividimos el mensaje en las líneas para la animación
    const lineasMensaje = textoMensaje.split('\\n');
    
    // Se crean los elementos <p> para cada línea
    const mensajeFlotante = document.querySelector('.mensaje-flotante');
    mensajeFlotante.innerHTML = ''; // Limpia el contenido anterior
    
    let lineasElements = [];
    lineasMensaje.forEach((texto, index) => {
        const p = document.createElement('p');
        p.className = 'linea-animada';
        p.id = `linea-${index}`;
        mensajeFlotante.appendChild(p);
        lineasElements.push({ element: p, text: texto });
    });
    
    // --- Lógica de Escritura Tipo Máquina de Escribir ---

    const velocidad = 75; // Milisegundos entre cada letra
    let indiceLineaActual = 0;
    let indiceLetraActual = 0;

    function escribirMensaje() {
        if (indiceLineaActual < lineasElements.length) {
            const current = lineasElements[indiceLineaActual];
            
            if (indiceLetraActual < current.text.length) {
                // Escribir la letra
                current.element.innerHTML += current.text.charAt(indiceLetraActual);
                indiceLetraActual++;
                setTimeout(escribirMensaje, velocidad);
            } else {
                // Terminar la línea
                current.element.style.borderRight = 'none'; // Quita el cursor
                indiceLineaActual++;
                indiceLetraActual = 0;
                setTimeout(escribirMensaje, 500); // Espera medio segundo antes de la siguiente línea
            }
        }
    }

    // Inicia la animación de escritura después de que la rosa empieza a crecer (2.5 segundos)
    setTimeout(escribirMensaje, 2500); 

});
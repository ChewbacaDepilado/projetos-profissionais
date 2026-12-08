function gerar() {
    var frase = document.getElementById('frase')
    // Seleciona a tag <video>
    const videoElement = document.querySelector("#video video");

    // Define o caminho do vídeo
    videoElement.src = "video-surpresa.mp4"; // Substitua com o nome correto do seu vídeo

    // Mostra o vídeo (caso o CSS ou HTML esconda inicialmente)
    videoElement.style.display = "block";

    // Reproduz o vídeo automaticamente
    videoElement.play();
    frase.textContent = "Você é a minha maior surpresa! 💖"
    document.body.style.backgroundColor = 'pink'
    }
    

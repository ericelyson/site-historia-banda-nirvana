// Seleciona o botão pelo ID
const backToTopButton = document.getElementById("backToTop");

// Monitora o evento de rolagem (scroll) da janela
window.onscroll = function(){
// Se a rolagem for maior que 300px, mostra o botão, senão esconde
    if(document.body.scrollTop > 300 || document.documentElement.scrollTop > 300){
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
};

// Adiciona a função de clique
backToTopButton.onclick = function(){
    // Rola suavemente para o topo da página
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

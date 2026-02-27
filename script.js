// Este código diz ao navegador para esperar até a página carregar toda
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleciona todos os links do menu que começam com '#'
    const linksMenu = document.querySelectorAll('nav a[href^="#"]');

    linksMenu.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Impede o salto brusco padrão

            // Pega o destino do link (ex: #galeria)
            const destinoId = this.getAttribute('href');
            const destinoSecao = document.querySelector(destinoId);

            // Faz a rolagem suave até a secção
            if (destinoSecao) {
                destinoSecao.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
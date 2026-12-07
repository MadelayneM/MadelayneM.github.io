
// Atualiza automaticamente o ano do rodapé

const anoAtual = new Date().getFullYear();

const rodape = document.querySelector("footer p");

if (rodape) {
    rodape.textContent =
        `© ${anoAtual} Madelayne. Desenvolvido por mim.`;
}

// Adiciona navegação suave aos links internos

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {
            event.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

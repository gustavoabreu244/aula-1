document.addEventListener('DOMContentLoaded', () => {
    const headerImage = document.querySelector('.header-image');
    const timelineItems = document.querySelectorAll('.timeline-item');

    // Efeito de Parallax no cabeçalho
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        headerImage.style.transform = `translateY(${scrollPosition * 0.5}px) scale(1.1)`;
    });

    // Animação dos itens da linha do tempo ao rolar a página
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        
        timelineItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            
            // Adiciona a classe 'visible' quando o item entra na tela
            if (itemTop < windowHeight - 150) {
                item.classList.add('visible');
            } else {
                // Remove a classe quando o item sai da tela, para o efeito ser repetido
                item.classList.remove('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    
    // Executa a função na primeira vez para itens que já estão visíveis
    revealOnScroll();
});
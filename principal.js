// Função para navegar entre as seções do menu
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = document.querySelectorAll('.menu-item');
    const contentSections = document.querySelectorAll('.content-section');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Remove a classe active de todos os itens do menu
            menuItems.forEach(i => i.classList.remove('active'));
            
            // Adiciona a classe active ao item clicado
            this.classList.add('active');
            
            // Esconde todas as seções de conteúdo
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Mostra a seção de conteúdo correspondente
            document.getElementById(target).classList.add('active');
        });
    });
    
    // Ativar o primeiro item do menu por padrão
    if (menuItems.length > 0) {
        menuItems[0].click();
    }
});

// Função para navegar para outras páginas (simulação)
function navigateTo(page) {
    // Em um cenário real, isso redirecionaria para outra página
    // Aqui estamos apenas simulando com um alerta
    //alert(`Navegando para: ${page}\n\nEm uma implementação real, isso levaria você para uma página detalhada.`);
    
    // Em um caso real, você usaria:
    // window.location.href = page + '.html';
}

// Efeitos de hover para os cards
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.classList.add('pulse');
    });
    
    card.addEventListener('mouseleave', function() {
        this.classList.remove('pulse');
    });
});

// Efeito de digitação no título (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Aplicar efeito de digitação ao título quando a página carrega
window.onload = function() {
    const title = document.querySelector('.header h1');
    const originalText = title.innerText;
    typeWriter(title, originalText, 80);
}
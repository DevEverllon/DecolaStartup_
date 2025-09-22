// Responsivo: Menu hamburguer
// Seleciona o botão hambúrguer e os links de navegação
const navToggle = document.querySelector('.navbar-toggle');
const navLinks = document.querySelector('.nav-links');

// Adiciona um ouvinte de evento de clique ao botão hambúrguer
navToggle.addEventListener('click', () => {
    // Alterna a classe 'active' nos links de navegação
    navLinks.classList.toggle('active');
});


const menu = document.querySelector('.navbar');

let lastScrolly = window.scrollY; // Pega a posição atual do scroll]

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY; // Pega a posição atual do scroll

    if(currentScrollY > lastScrolly && currentScrollY > 10){
        menu.classList.add('navbar-hidden'); // Adiciona a classe para esconder o menu
    }
    else{
        menu.classList.remove('navbar-hidden'); // Remove a classe para mostrar o menu  
    }

    lastScrolly = currentScrollY; // Atualiza a última posição de rolagem
});

// Adiciona um pequeno buffer para evitar flickering ao rolar para cima
// Isso ajuda a garantir que o menu não desapareça imediatamente ao rolar um pouco para cima
// e melhora a experiência do usuário.


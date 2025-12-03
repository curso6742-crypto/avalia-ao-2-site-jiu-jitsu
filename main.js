document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------
    // 1. Lógica do Menu Hamburguer (para mobile)
    // ----------------------------------------------------------------
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        // Alterna a classe 'open' para mostrar/esconder o menu
        navLinks.classList.toggle('open');
    });

    // ----------------------------------------------------------------
    // 2. Lógica das Abas de Técnicas
    // ----------------------------------------------------------------
    const abaBotoes = document.querySelectorAll('.aba-btn');
    const abaConteudos = document.querySelectorAll('.aba-conteudo');

    abaBotoes.forEach(botao => {
        botao.addEventListener('click', () => {
            // Remove a classe 'active' de todos os botões e conteúdos
            abaBotoes.forEach(b => b.classList.remove('active'));
            abaConteudos.forEach(c => c.classList.remove('active'));

            // Adiciona a classe 'active' ao botão clicado
            botao.classList.add('active');

            // Pega o ID da aba que deve ser mostrada
            const idConteudo = botao.getAttribute('data-aba');
            const conteudoAtivo = document.getElementById(idConteudo);

            // Adiciona a classe 'active' ao conteúdo correspondente
            if (conteudoAtivo) {
                conteudoAtivo.classList.add('active');
            }
        });
    });

    // Garante que o primeiro conteúdo esteja ativo ao carregar
    if (abaBotoes.length > 0) {
        // Simula o clique no primeiro botão para iniciar a primeira aba
        document.querySelector('.aba-btn[data-aba="guarda"]').click();
    }
});
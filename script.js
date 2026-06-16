document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Controle do Menu Responsivo Hambúrguer
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 2. Animação de Surgimento Gradual ao Rolar (Scroll Reveal)
    const alvosScroll = document.querySelectorAll('.scroll-reveal');
    
    const checarScroll = () => {
        const gatilhoMapeado = window.innerHeight * 0.85;
        
        alvosScroll.forEach(elemento => {
            const topoElemento = elemento.getBoundingClientRect().top;
            if (topoElemento < gatilhoMapeado) {
                elemento.classList.add('active');
            }
        });
    };

    // Dispara uma verificação inicial e vincula ao evento de rolagem
    checarScroll();
    window.addEventListener('scroll', checarScroll);

    // 3. Sistema de Notificação Dinâmica com Efeito Deslizante (Injeção)
    const alertas = [
        "Um novo orçamento de reparo foi solicitado agora!",
        "Controlador Curtis finalizado e enviado para teste em bancada.",
        "Solicitação de preventiva registrada para filial logística.",
        "Atendimento agendado via WhatsApp com sucesso!"
    ];

    const painelNotificacao = document.getElementById('liveNotification');
    const textoNotificacao = document.getElementById('notificationText');

    if (painelNotificacao && textoNotificacao) {
        // Mostra a primeira notificação logo após 2 segundos da página aberta
        setTimeout(() => {
            painelNotificacao.classList.add('show');
        }, 2000);

        // Ciclo contínuo de ocultação, alteração e re-exibição
        setInterval(() => {
            painelNotificacao.classList.remove('show');
            
            setTimeout(() => {
                const fraseAleatoria = alertas[Math.floor(Math.random() * alertas.length)];
                textoNotificacao.innerText = fraseAleatoria;
                painelNotificacao.classList.add('show');
            }, 600); // Aguarda o tempo exato da transição do CSS terminar
        }, 9000); 
    }

    // 4. Encaminhamento do Formulário de Contato para o WhatsApp
    const formElement = document.getElementById('grifoForm');
    if (formElement) {
        formElement.addEventListener('submit', (e) => {
            e.preventDefault();

            const nome = document.getElementById('formNome').value;
            const wpp = document.getElementById('formWpp').value;
            const servico = document.getElementById('formServico').value;
            const msg = document.getElementById('formMensagem').value;

            const mensagemFinal = `Olá Grifo Controladores!\n\nMe chamo *${nome}* (${wpp}).\nEnviei uma solicitação pelo formulário do site:\n\n*Serviço solicitado:* ${servico}\n*Detalhes do Equipamento / Falha:* ${msg}`;
            
            const linkDireto = `https://wa.me/5514998284291?text=${encodeURIComponent(mensagemFinal)}`;
            window.open(linkDireto, '_blank');
        });
    }
});

// 5. Lógica de Navegação por Abas (Tabs) do Bloco de Serviços
function switchTab(event, tabId) {
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active-content');
    });

    const tabButtons = document.querySelectorAll('.tab-btn');
    btn => btn.classList.remove('active');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(tabId).classList.add('active-content');
    event.currentTarget.classList.add('active');
}

// 6. Vinculação automática do botão interno dos cards com o seletor do formulário
function preencherServico(nomeDoServico) {
    const inputSelect = document.getElementById('formServico');
    if (inputSelect) {
        inputSelect.value = nomeDoServico;
    }
}
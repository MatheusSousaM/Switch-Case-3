// Aguarda o carregamento completo do conteúdo da página antes de executar o script
document.addEventListener('DOMContentLoaded', function() {

    // Exibe as opções para o usuário
    const escolhaUsuario = prompt(
        "Bem-vindo ao seletor de temas para Desenvolvimento de Jogos!\n\n" +
        "Digite o número da sua escolha:\n" +
        "1 - Design de Jogos (Game Design)\n" +
        "2 - Programação de Gameplay\n" +
        "3 - Arte e Modelagem 3D\n" +
        "4 - Efeitos Sonoros e Trilha Sonora"
    );

    // Converte a entrada do usuário para um número inteiro
    const opcao = parseInt(escolhaUsuario);
    let mensagemTema;
    let mensagemIncentivo = ""; // Inicia a mensagem de incentivo como vazia

    // Utiliza a estrutura SWITCH para selecionar a mensagem apropriada
    switch (opcao) {
        case 1:
            mensagemTema = "<h2>Você escolheu Design de Jogos!</h2><p>Esta é a alma de qualquer jogo, onde as regras, a diversão e a experiência do jogador são criadas.</p>";
            break;
        case 2:
            mensagemTema = "<h2>Você escolheu Programação de Gameplay!</h2><p>A área perfeita para quem gosta de lógica e de dar vida aos personagens e às mecânicas do jogo através do código.</p>";
            break;
        case 3:
            mensagemTema = "<h2>Você escolheu Arte e Modelagem 3D!</h2><p>Uma escolha fantástica para mentes criativas que desejam construir os mundos e os personagens que encantam os jogadores.</p>";
            break;
        case 4:
            mensagemTema = "<h2>Você escolheu Efeitos Sonoros e Trilha Sonora!</h2><p>O som é crucial para a imersão. Você será responsável por criar a atmosfera e a emoção do jogo através do áudio.</p>";
            break;
        default:
            mensagemTema = "<h2>Opção inválida.</h2><p>Por favor, atualize a página e escolha um número entre 1 e 4 para explorar uma das áreas.</p>";
            break;
    }


    if (opcao >= 1 && opcao <= 4) {
        mensagemIncentivo = "<p>Excelente escolha! Agora é a hora de mergulhar fundo. Explore tutoriais, pratique com pequenas ideias e construa seu portfólio. A jornada para se tornar um desenvolvedor de jogos começa com o primeiro projeto. Boa sorte!</p>";
    }

    // Seleciona a div 'resultado' e insere as mensagens nela
    const divResultado = document.getElementById('resultado');
    divResultado.innerHTML = mensagemTema + mensagemIncentivo;

});
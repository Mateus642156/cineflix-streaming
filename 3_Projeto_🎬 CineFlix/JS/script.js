
// Botâo dos favoritos
const btnFavorito = document.querySelectorAll(".btn-favoritar");
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
const btnFavoritoHero =
    document.querySelectorAll(".favorito");

btnFavoritoHero.forEach((botao) => {

    botao.addEventListener("click", () => {

        const filme =
            botao.dataset.filme.toLowerCase();

        if (!favoritos.includes(filme)) {

            favoritos.push(filme);

            botao.classList.add("favoritado");

            botao.innerHTML =
                "❤️ Favoritado";

        } else {

            favoritos =
                favoritos.filter(item =>
                    item !== filme
                );

            botao.classList.remove("favoritado");

            botao.innerHTML =
                '<i class="bi bi-plus-lg"></i> Adicionar aos favoritos';

        }

        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );

        console.log(favoritos);

    });

});



btnFavorito.forEach((botao) => {

    const filme = botao.dataset.filme;

    if (favoritos.includes(filme)) {

        botao.classList.add("favoritado");

        botao.innerHTML =
            "❤️ Favoritado";


    }



    botao.addEventListener("click", (e) => {

        e.stopPropagation();

        const filme = botao.dataset.filme;

        console.log(filme);


        botao.classList.toggle("favoritado");


        if (botao.classList.contains("favoritado")) {

            favoritos.push(filme);



        } else {

            favoritos =
                favoritos.filter(item =>
                    item !== filme
                );


            console.log(favoritos);

            botao.innerHTML =
                '<i class="bi bi-heart-fill"></i>';

        }

        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );

    });


});



// Input pesquisa de filmes
const pesquisa = document.getElementById("pesquisa");

const filmes = document.querySelectorAll(".card-filme");

pesquisa.addEventListener("keyup", () => {
    const valor = pesquisa.value.toLowerCase();

    filmes.forEach((filme) => {

        console.log(filme.dataset.filme);
        const nome = filme.dataset.filme.toLowerCase();

        if (nome.includes(valor)) {
            filme.style.display = "block";
        } else {
            filme.style.display = "none";
        }
    })
});


// Menu escondido cabecalho
const btnPerfil = document.querySelector(".btn-perfil");
const menuPerfil = document.querySelector(".menu-perfil");

btnPerfil.addEventListener("click", () => {
    menuPerfil.classList.toggle("ativo");
});

//Modal filmes-conteudo
const cardFilmes = document.querySelectorAll(".card-filme");

const fechar = document.querySelector(".fechar");

const modal = document.querySelector(".modal");

const modalTitulo = document.querySelector(".modal-titulo");

const modalImg = document.querySelector(".modal-img");

const modalDescricao = document.querySelector(".modal-descricao");

const modalNota = document.querySelector(".nota");

const modalGenero = document.querySelector(".genero");

const modalAno = document.querySelector(".ano");

let filmeAtual = "";


cardFilmes.forEach((card) => {

    card.addEventListener("click", () => {

        filmeAtual =
            card.dataset.filme.toLowerCase();


        modalTitulo.textContent = card.dataset.filme;

        modalImg.src = card.dataset.img;

        modalDescricao.textContent = card.dataset.descricao;

        modalGenero.textContent = "🎭 " + card.dataset.genero;

        modalNota.textContent = "⭐ " + card.dataset.nota;

        modalAno.textContent = "📅 " + card.dataset.ano;

        modal.classList.add("ativo");

    });

});

fechar.addEventListener("click", () => {

    modal.classList.remove("ativo");

});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.classList.remove("ativo");

    }

});

// parte das categorias clica aparece a categoria certa
const categorias = document.querySelectorAll(".card-categoria");


categorias.forEach((categoria) => {

    categoria.addEventListener("click", () => {

        const generoSelecionado =
            categoria.dataset.categoria;


        cardFilmes.forEach((filme) => {

            const generoFilme =
                filme.dataset.genero;

            if (generoFilme === generoSelecionado) {

                filme.style.display = "block";

            } else {

                filme.style.display = "none";

            }

        });

    });

});

categorias.forEach((cat) => {

    cat.addEventListener("click", () => {

        categorias.forEach((item) => {

            item.classList.remove("ativa");

        });

        cat.classList.add("ativa");

    });

});

const verTodas =
    document.querySelectorAll(".ver-todas");

verTodas.forEach((link) => {

    link.addEventListener("click", (e) => {

        e.preventDefault();

        cardFilmes.forEach((filme) => {

            filme.style.display = "block";

        });

    });

});


//Btn-sino cabecalho 
const btnSino = document.querySelector(".btn-sino");
const notificacao = document.querySelector(".menu-notificacao");

btnSino.addEventListener("click", () => {
    notificacao.classList.toggle("ativo");
});

document.addEventListener("click", (evento) => {

    if (
        !btnSino.contains(evento.target) &&
        !notificacao.contains(evento.target)
    ) {

        notificacao.classList.remove("ativo");

    }

});

// minha lista favorita
const minhaLista = document.querySelector(".minha-lista");



minhaLista.addEventListener("click", (e) => {

    e.preventDefault();

    cardFilmes.forEach((filme) => {

        const nomeFilme =
            filme.dataset.filme.toLowerCase();

        if (
            favoritos.includes(nomeFilme)
        ) {

            filme.style.display =
                "block";

        } else {

            filme.style.display =
                "none";

        }

    });

});

// Inicio dar reset 
const incicio = document.querySelector(".inicio");

incicio.addEventListener("click", (e) => {
    e.preventDefault();

    cardFilmes.forEach((filme) => {
        filme.style.display = "block";
    })

    categorias.forEach((categoria) => {

        categoria.classList.remove("ativa");

    });


})

//favoritos 
const favoritosMenu = document.querySelector('.favoritos');

favoritosMenu.addEventListener('click', (e) => {
    e.preventDefault();

    cardFilmes.forEach((filme) => {
        const nomeFilme = filme.dataset.filme.toLowerCase();

        if (favoritos.includes(nomeFilme)) {
            filme.style.display = "block";
        } else {
            filme.style.display = "none";
        }

    })
});

//botao asssitir agora 
const btnAssistirAgora = document.querySelectorAll(".btn-red");

btnAssistirAgora.forEach((botao) => {

    botao.addEventListener("click", () => {

        const filme =
            botao.dataset.filme;

        localStorage.setItem(
            "ultimoAssistido",
            filme
        );



    });

});


// Botao de assistir e assistir depois 

const menuAssistirDepois = document.querySelector(".assistir-depois");

const ultimoAssistido =
    localStorage.getItem(
        "ultimoAssistido"
    );

menuAssistirDepois.addEventListener("click", (e) => {

    e.preventDefault();

    cardFilmes.forEach((filme) => {

        const nomeFilme =
            filme.dataset.filme.toLowerCase();

        if (
            nomeFilme === ultimoAssistido
        ) {

            filme.style.display = "block";

        } else {

            filme.style.display = "none";

        }

    });

});

//configuracoes
const configuracoes = document.querySelector(".configuracoes");

const modalConfig = document.querySelector(".modal-config");

const fecharConfig = document.querySelector(".fechar-config");

configuracoes.addEventListener("click", (e) => {

    e.preventDefault();

    modalConfig.classList.add("ativo");

    notificacao.classList.remove("ativo");

    modalConfig.classList.add("ativo");

});

fecharConfig.addEventListener("click", () => {

    modalConfig.classList.remove("ativo");



});


// modal configuraçoes tema claro botoes
const temaClaro = document.querySelector(".tema-claro");

temaClaro.addEventListener("click", (e) => {
    e.preventDefault();


    page.classList.toggle("tema-claro");

    if (page.classList.contains("tema-claro")) {

        temaClaro.textContent =
            "🌙 Tema Escuro";

    } else {

        temaClaro.textContent =
            "🌞 Tema Claro";

    }


    localStorage.setItem(
        "tema",
        document.body.classList.contains(
            "tema-claro"
        )
    );
})


// notficações do sino
const notificacoes = document.querySelector(".notificacoes");

let notificacoesAtivas =
    JSON.parse(
        localStorage.getItem("notificacoes")
    ) ?? true;

notificacoes.addEventListener("click", (e) => {

    e.preventDefault();

    notificacoesAtivas =
        !notificacoesAtivas;

    localStorage.setItem(
        "notificacoes",
        JSON.stringify(
            notificacoesAtivas
        )
    );

    if (notificacoesAtivas) {

        notificacoes.textContent =
            "🔔 Notificações Ativadas";

    } else {

        notificacoes.textContent =
            "🔕 Notificações Desativadas";

    }

});

// /*Modal de configuraçoes  da  janela modal-config*/
const perfilConfig = document.querySelector(".perfil-config");
const modalPerfil = document.querySelector(".modal-perfil");
const fecharPerfil = document.querySelector(".fechar-perfil");
const btnCineFlix = document.querySelector(".cineFlix-config");

perfilConfig.addEventListener('click', (evento) => {
    evento.preventDefault();


    menuPerfil.classList.remove("ativo");

    notificacao.classList.remove("ativo");

    modalPerfil.classList.add("ativo");


});

fecharPerfil.addEventListener("click", () => {
    modalPerfil.classList.remove("ativo");
})

//Modal coneflix v1.0
const modalCineFlix = document.querySelector(".modal-cineFlix");
const cineFlixConteudo = document.querySelector(".cineFlix-conteudo");
const fecharCineFlix = document.querySelector(".fechar-cineFlix");

btnCineFlix.addEventListener("click", (evento) => {
    evento.preventDefault();

    modalCineFlix.classList.add("ativo");

    notificacao.classList.remove("ativo");

    modalCineFlix.classList.add("ativo");

});

fecharCineFlix.addEventListener("click", () => {
    modalCineFlix.classList.remove("ativo");
})

modalCineFlix.addEventListener("click", (e) => {

    if (e.target === modalCineFlix) {

        modalCineFlix.classList.remove("ativo");

    }

});

//menu-prefilLink
const menuPerfilLink = document.querySelector(".menu-perfilLink");

menuPerfilLink.addEventListener("click", (e) => {
    e.preventDefault();
    modalPerfil.classList.add("ativo");

});

const btnConfigConfiguracoes = document.querySelector(".btnConfigConfiguracoes");

btnConfigConfiguracoes.addEventListener("click", (e) => {
    e.preventDefault();
    modalConfig.classList.add("ativo");

});

const btnSair = document.querySelector(".btnSair");
const modalSair = document.querySelector(".modal-sair");
const fecharSair = document.querySelector(".fechar-sair");


btnSair.addEventListener("click", (e) => {

    e.preventDefault();

    modalSair.classList.add("ativo");

    notificacao.classList.remove("ativo");

    modalSair.classList.add("ativo");

});

fecharSair.addEventListener("click", () => {

    modalSair.classList.remove("ativo");

});

// btn-Bem-vindo
const btnNovoFilme = document.querySelector(".btnNovoFilme");
const btnNovaSerie = document.querySelector(".btnNovaSerie");
const btnBemVindo = document.querySelector(".btnBemVindo");

btnNovoFilme.addEventListener('click', (e) => {
    e.preventDefault();

    modalTitulo.textContent = "Novo Filme";

    modalImg.src =
        "IMG-2/batman.webp";

    modalDescricao.textContent = "Novo filme adicionado comm sucesso";

    modal.classList.add("ativo");
});

btnNovaSerie.addEventListener('click', (e) => {
    e.preventDefault();

    modalTitulo.textContent = "Nova Série";

    modalImg.src =
        "IMG-SERIES/wandinha.webp";

    modalDescricao.textContent = "Nova série adicionada com sucesso";

    modal.classList.add("ativo");

});

btnBemVindo.addEventListener("click", (e) => {
    e.preventDefault();

    modalCineFlix.classList.add("ativo");

})





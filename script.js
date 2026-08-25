<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Portfólio pessoal de Daniel Godoy">
    <title>Daniel Godoy | Portfólio</title>

    <link rel="stylesheet" href="estilo.css">
</head>

<body>

    <header>
        <nav class="navbar">
            <h1>Daniel Godoy</h1>

            <ul class="menu">
                <li><a href="#sobre">Sobre Mim</a></li>
                <li><a href="#formacao">Formação</a></li>
                <li><a href="#portfolio">Portfólio</a></li>
                <li><a href="#contato">Contato</a></li>
            </ul>
        </nav>
    </header>

    <main>

        <!-- SOBRE MIM -->
        <section id="sobre" class="hero">
            <div class="hero-text">
                <p class="destaque">Olá, eu sou</p>
                <h2>Daniel Godoy</h2>

                <p>
                    Sou estudante de Informática, interessado em tecnologia,
                    programação e desenvolvimento de soluções digitais.
                </p>

                <a href="#portfolio" class="botao">Conheça meu trabalho</a>
            </div>

            <div class="avatar">
                <span>LG</span>
            </div>
        </section>

        <!-- FORMAÇÃO -->
        <section id="formacao" class="secao">
            <div class="titulo">
                <p>Minha trajetória</p>
                <h2>Formação</h2>
            </div>

            <div class="card-formacao">
                <div class="icone">🎓</div>

                <div>
                    <h3>Informática</h3>
                    <h4>Oswaldo Cruz</h4>
                    <p>São Paulo - SP</p>

                    <p>
                        Formação voltada para conhecimentos de informática,
                        tecnologia, programação, desenvolvimento de sistemas
                        e utilização de ferramentas digitais.
                    </p>
                </div>
            </div>
        </section>

        <!-- PORTFÓLIO -->
        <section id="portfolio" class="secao portfolio">
            <div class="titulo">
                <p>Meus trabalhos</p>
                <h2>Portfólio</h2>
            </div>

            <div class="projetos">

                <article class="projeto">
                    <div class="projeto-topo azul">
                        <span>01</span>
                    </div>

                    <div class="projeto-conteudo">
                        <h3>Site Institucional</h3>

                        <p>
                            Projeto de desenvolvimento de um site institucional
                            utilizando HTML e CSS, com foco em organização,
                            navegação e apresentação das informações.
                        </p>

                        <div class="tags">
                            <span>HTML</span>
                            <span>CSS</span>
                        </div>
                    </div>
                </article>

                <article class="projeto">
                    <div class="projeto-topo roxo">
                        <span>02</span>
                    </div>

                    <div class="projeto-conteudo">
                        <h3>Sistema de Cadastro</h3>

                        <p>
                            Projeto acadêmico voltado para criação de uma
                            interface de cadastro, trabalhando conceitos de
                            programação e organização de dados.
                        </p>

                        <div class="tags">
                            <span>JavaScript</span>
                            <span>Programação</span>
                        </div>
                    </div>
                </article>

                <article class="projeto">
                    <div class="projeto-topo verde">
                        <span>03</span>
                    </div>

                    <div class="projeto-conteudo">
                        <h3>Calculadora Web</h3>

                        <p>
                            Aplicação web desenvolvida para realizar operações
                            matemáticas básicas e praticar lógica de programação
                            utilizando JavaScript.
                        </p>

                        <div class="tags">
                            <span>HTML</span>
                            <span>JavaScript</span>
                        </div>
                    </div>
                </article>

            </div>
        </section>

        <!-- CONTATO -->
        <section id="contato" class="secao contato">
            <div class="titulo">
                <p>Entre em contato</p>
                <h2>Contato</h2>
            </div>

            <div class="contato-container">

                <div class="contato-info">
                    <h3>Vamos conversar?</h3>

                    <p>
                        Utilize o formulário ao lado para enviar uma mensagem.
                    </p>

                    <div class="info-item">
                        <span>📍</span>
                        <div>
                            <strong>Localização</strong>
                            <p>São Paulo - SP</p>
                        </div>
                    </div>

                    <div class="info-item">
                        <span>💻</span>
                        <div>
                            <strong>Área</strong>
                            <p>Informática e Tecnologia</p>
                        </div>
                    </div>
                </div>

                <form id="formularioContato">

                    <label for="nome">Nome</label>
                    <input
                        type="text"
                        id="nome"
                        name="nome"
                        placeholder="Digite seu nome"
                        required
                    >

                    <label for="email">E-mail</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Digite seu e-mail"
                        required
                    >

                    <label for="assunto">Assunto</label>
                    <input
                        type="text"
                        id="assunto"
                        name="assunto"
                        placeholder="Digite o assunto"
                        required
                    >

                    <label for="mensagem">Mensagem</label>
                    <textarea
                        id="mensagem"
                        name="mensagem"
                        rows="6"
                        placeholder="Digite sua mensagem"
                        required
                    ></textarea>

                    <button type="submit">Enviar mensagem</button>

                    <p id="mensagemFormulario"></p>

                </form>

            </div>
        </section>

    </main>

    <footer>
        <p>© 2026 Daniel Godoy. Todos os direitos reservados.</p>
        <p>Desenvolvido para o projeto de Informática.</p>
    </footer>

    <script src="script.js"></script>

</body>
</html>
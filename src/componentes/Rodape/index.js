import './Rodape.css'

const Rodape = () => {
    return (
        <footer className="footer">
            <section>
                <ul>
                    <li>
                        <a href="https://facebook.com">
                            <img src="/imagens/fb.png" alt="Logo do Facebook" />
                        </a>
                    </li>
                    <li>
                        <a href="https://twitter.com">
                            <img src="/imagens/tw.png" alt="Logo do Twitter" />
                        </a>
                    </li>
                    <li>
                        <a href="https://instagram.com">
                            <img src="/imagens/ig.png" alt="Logo do Instagram"/>
                        </a>
                    </li>
                </ul>
            </section>
            <section>
                <img src="/imagens/logo.png" alt="Logo da Organo" />
            </section>
            <section>
                <p>Desenvolvido por Alura / Cauê Rocha</p>
            </section>
        </footer>
    )
}


export default Rodape
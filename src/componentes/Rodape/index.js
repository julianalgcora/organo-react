import './Rodape.css'

const Rodape = () => {
    return (
        <section className='rodape'>
            <div className='icones'>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <img src="/imagens/fb.png" alt="Ícone do Facebook" />
                </a>

                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <img src="/imagens/tw.png" alt="Ícone do Twitter" />
                </a>

                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <img src="/imagens/ig.png" alt="Ícone do Instagram" />
                </a>
            </div>

            <div className='logo'>
                <img src="/imagens/logo.png" alt="Logotipo da Organo" />
            </div>

            <div className='credito'>Desenvolvido por Juliana.</div>
        </section>
    )
}

export default Rodape
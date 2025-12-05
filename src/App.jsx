import s from './App.module.css'
import logo from '/logo.jpeg'

function App() {

  return (
    <>
    <nav className={s.nav}>
      <a href="#h1">reforma</a>
      <a href="#h2">quem somos</a>
      <a href="#h3">atuação</a>
      <a href="#h4">proficionas</a>
      <a href="#h5">contéudo</a>
      <h1><img src={logo} alt={logo} width={200} /></h1>
    </nav>

    <main>
    <section className={s.s1}>
      <div>  
      <h1 className={s.title}>Credibilidade, segurança e resultado</h1>
      <p>Trabalhamos ao lado dos nossos clientes na busca por conformidade e</p>
      <p>resultados no ambiente tributário. Somos propositivos em temas de economia</p>
      <p>e recuperação tributária. Quando somos procurados, nossa orientação é</p>
      <p>reduzir o risco da operação ao aplicar décadas de experiência combinado com</p>
      <p>elevado rigor. Assim, melhoramos a nossa performance e os processos de</p>
      <p>tomada de decisão dos nossos clientes.</p>
      </div>
    </section>
    
    <section className={s.s2}>
    <p><strong>QUEM SOMOS</strong></p>
    </section>
    </main>
    </>

  )
}

export default App

import s from './App.module.css'


function App() {

  return (
    <>
    <nav className={s.nav}>
      <a href="#h1">reforma</a>
      <a href="#h2">quem somos</a>
      <a href="#h3">atuação</a>
      <a href="#h4">proficionas</a>
      <a href="#h5">contéudo</a>
      <img width={20} src="link2.png" alt="link" />
      <img width={20} src="instagram.png" alt="instagram" />
      <img width={20} src="yt.png" alt="yt" />
      <img width={20} src="sp1.png" alt="sp" />
      <button>contato</button>
    </nav>


    <main>
    <section className={s.s1}>
      <div>  
      <h1  className={s.title}>Credibilidade, segurança e resultado</h1>
      <p>
      Trabalhamos ao lado dos nossos clientes na busca por conformidade e resultados no ambiente tributário. Somos propositivos em temas de economia e recuperação tributária. Quando somos procurados, nossa orientação é reduzir o risco da operação ao aplicar décadas de experiência combinado com elevado rigor. Assim, melhoramos a nossa performance e os processos de tomada de decisão dos nossos clientes.
      </p>
      </div>
    </section>

    <section className={s.video}>
      <h2>
       <h1>Quem Somos</h1>
        <li><strong>Especializado em oportunidades tributárias</strong></li>
        <p>Equipe multidisciplinar especializada em atuação estratégica em economia tributária. Entendemos cada setor e apresentamos os temas com maior impacto potencial.</p>  <iframe width="800px" height="355" src="https://open.spotify.com/embed/show/3z2k67lnJWq5TbKpMbz2Dg?utm_source=generator" frameborder="0" left={50} right={50} left= "100px" right= "350px" margin-top= "550px" ></iframe>
      </h2>
    </section>

    <section className={s.video1}>
      <h2>
        <iframe width="1500px" height="355" src="https://open.spotify.com/embed/playlist/3ehvsBaefa3cbhWAE2N6GG?utm_source=generator&theme=0" frameborder="0" left={50} right={50}></iframe>
      </h2>
    </section>

    <section className={s.s2}>
      <div>
      </div>
    </section>
    
    </main>
    </>

  )
}

export default App

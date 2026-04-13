import './App.css';

function App() {
  return (
    <div>

      {/* HEADER */}
      <header>
        <img 
          src="/foto.jpg" 
          alt="Minha foto" 
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            objectFit: "cover"
          }}
        />

        <h1>Joana Leal Bento</h1>

        <p>Estudante de Matemática e Sistemas para Internet</p>
      </header>

      {/* SOBRE */}
      <section>
        <h2>Sobre mim</h2>
        <p>
          Sou estudante de Matemática e Sistemas para Internet, com interesse em desenvolvimento web.
          Tenho conhecimento em HTML, CSS e estou aprendendo React.
        </p>

        <p>
          Também tenho interesse em design digital e papelaria personalizada, 
          buscando sempre unir criatividade com tecnologia.
        </p>
      </section>

      {/* PROJETOS */}
      <section>
        <h2>Meus Projetos</h2>

        <div className="card">
          <h3>Portfólio Web</h3>
          <p>Projeto desenvolvido como atividade acadêmica.</p>
        </div>

        <div className="card">
          <h3>Projeto 1</h3>
          <p>Desenvolvido durante a graduação.</p>
        </div>

        <div className="card">
          <h3>Site HTML e CSS</h3>
          <p>Site simples.</p>
        </div>

      </section>

      {/* CONTATO */}
      <section>
        <h2>Contato</h2>
        <p>Email: joana.equipqrr@gmail.com</p>
        <p>Cidade: Vila Nova do Piauí-PI</p>
      </section>

    </div>
  );
}

export default App;
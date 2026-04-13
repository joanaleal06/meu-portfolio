function Header() {
  return (
    <header>
      <img 
        src="/foto.jpg"
        alt="Minha foto"
        className="foto"
      />

      <h1>Joana Leal Bento</h1>
      <p>Estudante de Matemática e Sistemas para Internet</p>

      <button className="botao">Meus Projetos</button>
      <button className="botao">Contato</button>
    </header>
  );
}

export default Header;
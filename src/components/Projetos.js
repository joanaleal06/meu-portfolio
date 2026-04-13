function Projetos() {
  const listaProjetos = [
    { id: 1, nome: "Meu Portfólio", descricao: "Projeto desenvolvido em react" },
    { id: 2, nome: "Projeto 1", descricao: "Atividade de progamação web" },
    { id: 3, nome: "Site simples", descricao: "Feito com HTML e CSS" }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>
      {listaProjetos.map((projeto) => (
        <div key={projeto.id}>
          <h3>{projeto.nome}</h3>
          <p>{projeto.descricao}</p>
        </div>
      ))}
    </section>
  );
}

export default Projetos;
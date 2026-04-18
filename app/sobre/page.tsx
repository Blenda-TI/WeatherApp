import Link from 'next/link';

export default function Sobre() {
  return (
    <main className="container sobre-page">
      <h1>Sobre o Projeto</h1>
      <div className="card-info">
        <p><strong>Aluno:</strong> Blenda Moreira</p>
        <p><strong>Curso:</strong> Sistemas Para Internet </p>
        <p><strong>Instituição:</strong> FAETERJ – Unidade Barra Mansa</p>
        <hr />
        <p><em>O WeatherNow é uma plataforma inteligente de consulta climática desenvolvida para oferecer dados precisos com uma interface leve e intuitiva.
                Este projeto foi criado por Blenda Moreira como parte da disciplina de Programação e Design para Web II na FAETERJ-BM.
</em></p>
      </div>
      
      <div className="footer-links">
        <Link href="/" className="btn-link">Voltar para o Home</Link>
      </div>
    </main>
  );
}
import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';

export default function NotFoundPage() {
  return (
    <>
      <PageHead title="Página não encontrada" lede="Esta página não existe ou mudou de endereço." />
      <section className="section">
        <div className="wrap prose">
          <p>
            Volte à <Link to="/">página inicial</Link> ou escolha uma secção no menu.
          </p>
        </div>
      </section>
    </>
  );
}

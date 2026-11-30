import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { useT } from '../lib/i18n';

export default function NotFoundPage() {
  const t = useT();
  return (
    <>
      <PageHead title={t('Página não encontrada', 'Page not found')} lede={t('Esta página não existe ou mudou de endereço.', 'This page doesn’t exist or has moved.')} />
      <section className="section">
        <div className="wrap prose">
          <p>
            {t('Volte à', 'Go back to the')} <Link to="/">{t('página inicial', 'home page')}</Link>{' '}
            {t('ou escolha uma secção no menu.', 'or choose a section from the menu.')}
          </p>
        </div>
      </section>
    </>
  );
}

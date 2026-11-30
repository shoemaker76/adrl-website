import { useState, type FormEvent } from 'react';
import { site } from '../content/site';
import { useT } from '../lib/i18n';

// Messages are sent through Formspree (https://formspree.io), which forwards
// them to the association's mailbox. The address is only stored in the
// Formspree account, never in this site. The endpoint comes from the
// VITE_CONTACT_FORM_ENDPOINT build variable (see README).
const ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined;

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const t = useT();

  if (!ENDPOINT) {
    return (
      <div className="empty">
        <p>{t('O formulário de contacto ainda não está disponível.', 'The contact form is not available yet.')}</p>
        <p>
          {t('Entretanto, envie-nos uma mensagem pela', 'In the meantime, send us a message on the')}{' '}
          <a href={site.facebook} target="_blank" rel="noopener">
            {t('página da ADR Loureiro no Facebook', 'ADR Loureiro Facebook page')}
          </a>
          .
        </p>
      </div>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT!, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-done" role="status">
        <h3>{t('Mensagem enviada', 'Message sent')}</h3>
        <p>{t('Obrigado pelo contacto. Respondemos para o email que indicou assim que possível.', 'Thank you for getting in touch. We’ll reply to the email address you gave as soon as we can.')}</p>
        <button type="button" className="gallery-more" onClick={() => setStatus('idle')}>
          {t('Enviar outra mensagem', 'Send another message')}
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="cf-name">{t('Nome', 'Name')}</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-email">{t('O seu email', 'Your email')}</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required aria-describedby="cf-email-hint" />
        <small id="cf-email-hint">{t('Para lhe podermos responder.', 'So we can reply to you.')}</small>
      </div>
      <div className="field">
        <label htmlFor="cf-subject">
          {t('Assunto', 'Subject')} <span className="optional">{t('(opcional)', '(optional)')}</span>
        </label>
        <input id="cf-subject" name="_subject" type="text" />
      </div>
      <div className="field">
        <label htmlFor="cf-message">{t('Mensagem', 'Message')}</label>
        <textarea id="cf-message" name="message" rows={7} required />
      </div>
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="visually-hidden" aria-hidden="true" />

      {status === 'error' && (
        <p className="form-error" role="alert">
          {t('Não foi possível enviar a mensagem. Verifique a ligação à internet e tente novamente.', 'The message could not be sent. Check your internet connection and try again.')}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? t('A enviar…', 'Sending…') : t('Enviar mensagem', 'Send message')}
      </button>
      <p className="form-note">{t('Os seus dados são usados apenas para responder à sua mensagem.', 'Your details are only used to reply to your message.')}</p>
    </form>
  );
}

import { useState, type FormEvent } from 'react';
import { site } from '../content/site';

// Messages are sent through Formspree (https://formspree.io), which forwards
// them to the association's mailbox. The address is only stored in the
// Formspree account, never in this site. The endpoint comes from the
// VITE_CONTACT_FORM_ENDPOINT build variable (see README).
const ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined;

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  if (!ENDPOINT) {
    return (
      <div className="empty">
        <p>O formulário de contacto ainda não está disponível.</p>
        <p>
          Entretanto, envie-nos uma mensagem pela{' '}
          <a href={site.facebook} target="_blank" rel="noopener">
            página da ADR Loureiro no Facebook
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
        <h3>Mensagem enviada</h3>
        <p>Obrigado pelo contacto. Respondemos para o email que indicou assim que possível.</p>
        <button type="button" className="gallery-more" onClick={() => setStatus('idle')}>
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="cf-name">Nome</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-email">O seu email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required aria-describedby="cf-email-hint" />
        <small id="cf-email-hint">Para lhe podermos responder.</small>
      </div>
      <div className="field">
        <label htmlFor="cf-subject">
          Assunto <span className="optional">(opcional)</span>
        </label>
        <input id="cf-subject" name="_subject" type="text" />
      </div>
      <div className="field">
        <label htmlFor="cf-message">Mensagem</label>
        <textarea id="cf-message" name="message" rows={7} required />
      </div>
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="visually-hidden" aria-hidden="true" />

      {status === 'error' && (
        <p className="form-error" role="alert">
          Não foi possível enviar a mensagem. Verifique a ligação à internet e tente novamente.
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'A enviar…' : 'Enviar mensagem'}
      </button>
      <p className="form-note">Os seus dados são usados apenas para responder à sua mensagem.</p>
    </form>
  );
}

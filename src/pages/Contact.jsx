import { useState } from 'react';
import { site } from '../data/site.js';

const fields = [
  { name: 'name', label: 'Name', placeholder: 'Jane Smith', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', placeholder: 'jane@company.com', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', placeholder: 'Redesigning our onboarding', type: 'text' },
];

const empty = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const direct = Boolean(site.formKey);
  const complete = Object.values(values).every((v) => v.trim());
  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
    required: true,
  });

  const openDraft = () => {
    const body = `${values.message}\n\n${values.name} (${values.email})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!direct) return openDraft();
    if (status === 'sending') return;
    // Campo trampa: solo lo marcan los bots.
    const botcheck = e.currentTarget.elements.botcheck.checked;
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.formKey,
          botcheck,
          ...values,
          // Cómo se ve en la bandeja de entrada: quién escribe y que viene del portfolio.
          from_name: `${values.name} (Portfolio)`,
          subject: `New project inquiry: ${values.subject}`,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setValues(empty);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="page container contact">
      <div className="contact-intro">
        <h1 className="title">Tell me what your team needs.</h1>
        <p>
          Share what you’re working on, where you need design help and when you’d like to start. I’ll get back to
          you to talk through next steps.
        </p>
      </div>
      {status === 'sent' ? (
        <div className="form-sent" role="status">
          <h2>Message sent.</h2>
          <p>Thanks for reaching out. I’ll reply to the email you gave me.</p>
          <button type="button" onClick={() => setStatus('idle')}>Send another message</button>
        </div>
      ) : (
        <form onSubmit={submit}>
          {direct && <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />}
          {fields.map(({ name, label, ...props }) => (
            <label key={name}>
              {label}
              <input {...props} {...bind(name)} />
            </label>
          ))}
          <label>
            Project details
            <textarea placeholder="What you’re building, who’s on the team, your timeline and budget" {...bind('message')} />
          </label>
          <button type="submit" className={complete ? 'is-ready' : ''} disabled={status === 'sending'}>
            {!direct ? 'Open email draft' : status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'error' ? (
            <p className="form-note form-error" role="alert">
              Your message wasn’t sent. Try again, or{' '}
              <button type="button" onClick={openDraft}>send it from your email app</button>.
            </p>
          ) : (
            <p className="form-note">
              {direct ? 'Prefer email? Write to' : 'This opens a draft in your email app. Nothing happening? Write to'}{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          )}
        </form>
      )}
    </section>
  );
}

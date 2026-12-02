import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { paragraphs, phoneHref } from '../data/site';
import { useContent } from '../data/catalog';

/** ساخت شناسه‌ی لاتین برای لینک‌های فهرست */
const sectionId = (index: number) => `term-${index + 1}`;

export function TermsPage() {
  const { fields } = useContent();
  const termsSections = paragraphs(fields.termsBody).map(block => {
    const [title, ...body] = block.split("\n");
    return { title, body };
  });
  const note = fields.termsNote.split("{phone}");
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  return (
    <div className="container">
      <header className="page-head">
        <span className="page-head__eyebrow">قوانین و مقررات</span>
        <h1 className="page-head__title">{fields.termsTitle}</h1>
        <p className="page-head__text">
          {fields.termsUpdated}
        </p>
      </header>

      <div className="terms">
        <nav className="terms__toc" aria-label="فهرست بخش‌ها">
          {termsSections.map((section, index) => (
            <a key={index} href={`#/terms#${sectionId(index)}`}>
              {section.title}
            </a>
          ))}
        </nav>

        <div className="terms__body">
          {termsSections.map((section, index) => (
            <section
              className="terms__section"
              id={sectionId(index)}
              key={index}
              aria-labelledby={`${sectionId(index)}-title`}
            >
              <h2 className="terms__section-title" id={`${sectionId(index)}-title`}>
                {section.title}
              </h2>
              {section.body.map((paragraph, row) => (
                <p key={row}>{paragraph}</p>
              ))}
            </section>
          ))}

          <p className="terms__note">
            {note.map((text, index) => <span key={index}>
              {index > 0 && fields.phone && <a href={phoneHref(fields.phone) || undefined}>{fields.phone}</a>}
              {text}
            </span>)}
          </p>
        </div>
      </div>
    </div>
  );
}

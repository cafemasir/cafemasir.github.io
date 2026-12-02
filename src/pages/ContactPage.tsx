import { useContent } from '../data/catalog';
import { emailHref, phoneHref, safeHttps, splitRows } from '../data/site';
import { Icon } from '../components/ui/Icon';
import type { ComponentProps, ReactNode } from 'react';

function ContactCard({ icon, label, children }: {
  icon: ComponentProps<typeof Icon>['name']; label: string; children: ReactNode;
}) {
  return <div className="contact-card">
    <span className="contact-card__icon"><Icon name={icon} size={19} /></span>
    <div><div className="contact-card__label">{label}</div>{children}</div>
  </div>;
}

export function ContactPage() {
  const { fields } = useContent();
  const map = safeHttps(fields.map);
  const socials = splitRows(fields.socials, 3).filter(row => safeHttps(row[2]));
  const hours = splitRows(fields.hours, 3);
  return (
    <div className="container">
      <header className="page-head">
        <span className="page-head__eyebrow">تماس با ما</span>
        <h1 className="page-head__title">{fields.contactTitle}</h1>
        <p className="page-head__text">{fields.contactIntro}</p>
      </header>
      <div className="contact-grid contact-grid--info">
        <div className="contact-cards">
          {fields.phone && <ContactCard icon="phone" label="تلفن">
            <div className="contact-card__value"><a href={phoneHref(fields.phone) || undefined} dir="ltr">{fields.phone}</a></div>
          </ContactCard>}
          {fields.email && <ContactCard icon="phone" label="ایمیل">
            <div className="contact-card__value"><a href={emailHref(fields.email) || undefined} dir="ltr">{fields.email}</a></div>
          </ContactCard>}
          {(fields.address || map) && <ContactCard icon="pin" label="نشانی">
            <div className="contact-card__value">{fields.address}</div>
            {map && <a href={map} target="_blank" rel="noopener noreferrer">مشاهدهٔ نقشه</a>}
          </ContactCard>}
          {!!hours.length && <ContactCard icon="clock" label="ساعات کار">
            <div className="hours-list">{hours.map(([days, start, end], index) => (
              <div className="hours-list__row" key={index}><span>{days}</span><span>{start} تا {end}</span></div>
            ))}</div>
          </ContactCard>}
          {!!socials.length && <ContactCard icon="instagram" label="شبکه‌های اجتماعی">
            <div className="contact-card__value">{socials.map(([label, handle, url], index) => (
              <div key={index}>{label}{' '}<a href={safeHttps(url)} target="_blank" rel="noopener noreferrer" dir="ltr">{handle}</a></div>
            ))}</div>
          </ContactCard>}
        </div>
      </div>
    </div>
  );
}

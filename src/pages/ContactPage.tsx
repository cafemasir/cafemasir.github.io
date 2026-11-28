import { site } from '../data/site';
import { Icon } from '../components/ui/Icon';

export function ContactPage() {
  return (
    <div className="container">
      <header className="page-head">
        <span className="page-head__eyebrow">تماس با ما</span>
        <h1 className="page-head__title">تماس با کافه مسیر</h1>
        <p className="page-head__text">
          نشانی، ساعت کار و راه‌های ارتباط با کافه.
        </p>
      </header>

      <div className="contact-grid contact-grid--info">
        <div className="contact-cards">
          <div className="contact-card">
            <span className="contact-card__icon">
              <Icon name="phone" size={19} />
            </span>
            <div>
              <div className="contact-card__label">تلفن</div>
              <div className="contact-card__value">
                <a href={site.phoneHref} dir="ltr">
                  {site.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="contact-card">
            <span className="contact-card__icon">
              <Icon name="pin" size={19} />
            </span>
            <div>
              <div className="contact-card__label">نشانی</div>
              <div className="contact-card__value">{site.address}</div>
            </div>
          </div>

          <div className="contact-card">
            <span className="contact-card__icon">
              <Icon name="clock" size={19} />
            </span>
            <div>
              <div className="contact-card__label">ساعات کار</div>
              <div className="hours-list">
                {site.hours.map((row) => (
                  <div className="hours-list__row" key={row.days}>
                    <span>{row.days}</span>
                    <span>{row.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-card">
            <span className="contact-card__icon">
              <Icon name="instagram" size={19} />
            </span>
            <div>
              <div className="contact-card__label">آدرس پیج اینستاگرام</div>
              <div className="contact-card__value">
                {site.socials.map((social) => (
                  <div key={social.label}>
                    <a href={social.href} target="_blank" rel="noreferrer" dir="ltr">
                      {social.handle}
                    </a>{' '}

                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}

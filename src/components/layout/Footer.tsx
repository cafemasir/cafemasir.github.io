import logo from '../../pics/logo.webp';
import { Link } from 'react-router-dom';
import { phoneHref, splitRows } from '../../data/site';
import { useContent } from '../../data/catalog';

export function Footer() {
  const { fields, images } = useContent();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="brand">
              <span className="brand__mark">
                <img src={images.logo || logo} alt=""/>
              </span>
              <span className="brand__text">
                <span className="brand__name">{fields.name}</span>
                <span className="brand__latin">{fields.latin}</span>
              </span>
            </div>
            <p className="footer__about">{fields.footerAbout}</p>
          </div>

          <div>
            <h3 className="footer__title">دسترسی سریع</h3>
            <div className="footer__list">
              <Link to="/">منو</Link>
              <Link to="/about">درباره ما</Link>
              <Link to="/contact">تماس با ما</Link>
              <Link to="/terms">قوانین و مقررات</Link>
            </div>
          </div>

          <div>
            <h3 className="footer__title">تماس</h3>
            <div className="footer__list">
              <a href={phoneHref(fields.phone) || undefined} dir="ltr" style={{ textAlign: 'start' }}>
                {fields.phone}
              </a>
              <span>{fields.address}</span>
              {splitRows(fields.hours, 3).map(([days, start, end], index) => (
                <span key={index}>
                  {days} — {start} تا {end}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>{fields.footerCopyright}</span>
        </div>
      </div>
    </footer>
  );
}

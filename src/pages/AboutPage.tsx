import cafePhoto from '../pics/masiir.webp';
import { paragraphs, splitRows } from '../data/site';
import { useContent } from '../data/catalog';
import { ItemImage } from '../components/ui/ItemImage';

export function AboutPage() {
  const { fields, images } = useContent();
  return (
    <div className="container">
      <header className="page-head">
        <span className="page-head__eyebrow">درباره ما</span>
        <h1 className="page-head__title">{fields.aboutTitle}</h1>
        <p className="page-head__text">{fields.tagline}</p>
      </header>

      <div className="about-grid">
        <div className="prose">
          {paragraphs(fields.aboutBody).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="about-art">
          <ItemImage
            src={images.about || cafePhoto}
            alt={fields.aboutAlt}
            emoji="🪑"
          />
          <div className="about-art__caption">
           {fields.aboutCaption}
          </div>
        </div>
      </div>

      <div className="values">
        {splitRows(fields.aboutValues, 3).map(([emoji, title, text], index) => (
          <div className="value-card" key={index}>
            <span className="value-card__emoji" aria-hidden="true">
              {emoji}
            </span>
            <h2 className="value-card__title">{title}</h2>
            <p className="value-card__text">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

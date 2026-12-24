import photos from '../photos.json';

const tint = 'linear-gradient(90deg,rgba(198,211,200,.94),rgba(198,211,200,.84) 62%,rgba(198,211,200,.68))';

export default function PageBanner({ title, children, photo = 'hero' }) {
  const backgroundImage = [
    tint,
    `url(/images/${photo}.jpg)`,
    `url(${photos[photo]})`
  ].join(', ');

  return (
    <section className="banner" style={{ backgroundImage }}>
      <h1>{title}</h1>
      {children}
    </section>
  );
}

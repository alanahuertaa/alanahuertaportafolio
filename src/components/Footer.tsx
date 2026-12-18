import { site } from '../data/site';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-in">
        <p className="footer-line script">Gracias por explorar el archipiélago.</p>
        <div className="footer-cols">
          <a className="footer-mail" href={`mailto:${site.email}`}>{site.email}</a>
          <ul className="footer-social">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer-small">© {new Date().getFullYear()} {site.name} · {site.location}</p>
      </div>
    </footer>
  );
}

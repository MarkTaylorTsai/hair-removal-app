import { BRAND, LOCATIONS } from '../data/site'
import ContactLinks from './ContactLinks'

const Footer = () => (
  <footer className="site-footer bg-light text-center py-4 mt-5">
    <div className="container">
      <address className="mb-3">
        <ul className="list-unstyled mb-0">
          {LOCATIONS.map(({ city, detail }) => (
            <li key={city}>
              <span aria-hidden="true">📍</span> {detail}
            </li>
          ))}
        </ul>
      </address>
      <hr />
      <p className="mb-2">請透過以下管道預約：</p>
      <ContactLinks size="1.5rem" />
      <p className="small text-body-secondary mt-3 mb-0">
        © {new Date().getFullYear()} {BRAND.name} {BRAND.englishName}
      </p>
    </div>
  </footer>
)

export default Footer

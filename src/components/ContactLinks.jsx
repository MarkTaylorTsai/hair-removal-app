import { FaInstagram, FaPhoneAlt, FaLine } from 'react-icons/fa'
import { CONTACT } from '../data/site'

const LINKS = [
  { key: 'instagram', Icon: FaInstagram, color: '#E1306C', external: true, text: CONTACT.instagram.handle },
  { key: 'phone', Icon: FaPhoneAlt, color: '#212529', external: false, text: CONTACT.phone.display },
  { key: 'line', Icon: FaLine, color: '#00B900', external: true, text: CONTACT.line.handle },
]

// Booking links. `showText` adds the handle / number next to each icon.
const ContactLinks = ({ size = '1.75rem', showText = false, className = '' }) => (
  <ul className={`contact-links list-unstyled d-flex flex-wrap justify-content-center gap-3 mb-0 ${className}`}>
    {LINKS.map(({ key, Icon, color, external, text }) => {
      const { label, url } = CONTACT[key]
      return (
        <li key={key}>
          <a
            href={url}
            className="contact-link d-inline-flex align-items-center gap-2 text-decoration-none"
            style={{ color }}
            aria-label={showText ? undefined : `${label}：${text}`}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon aria-hidden="true" style={{ fontSize: size }} />
            {showText && (
              <span className="text-body">
                <span className="d-block small text-muted">{label}</span>
                {text}
              </span>
            )}
          </a>
        </li>
      )
    })}
  </ul>
)

export default ContactLinks

import type { IconType } from 'react-icons'
import { FaInstagram, FaLine, FaPhoneAlt } from 'react-icons/fa'
import { CONTACT } from '../data/site'

type ContactKey = keyof typeof CONTACT

interface LinkSpec {
  key: ContactKey
  Icon: IconType
  /** Icon colour; each passes the 3:1 non-text contrast ratio on white. */
  color: string
  external: boolean
  text: string
}

const LINKS: LinkSpec[] = [
  {
    key: 'instagram',
    Icon: FaInstagram,
    color: '#E1306C',
    external: true,
    text: CONTACT.instagram.handle,
  },
  {
    key: 'phone',
    Icon: FaPhoneAlt,
    color: '#212529',
    external: false,
    text: CONTACT.phone.display,
  },
  // LINE brand green (#00B900) is too light on white, so use a darker shade.
  { key: 'line', Icon: FaLine, color: '#008A00', external: true, text: CONTACT.line.handle },
]

interface ContactLinksProps {
  /** Icon size as a CSS length. */
  size?: string
  /** Show the label and handle / number next to each icon. */
  showText?: boolean
  className?: string
}

// Booking links: Instagram, phone and LINE.
const ContactLinks = ({
  size = '1.75rem',
  showText = false,
  className = '',
}: ContactLinksProps) => (
  <ul
    className={`contact-links list-unstyled d-flex flex-wrap justify-content-center gap-3 mb-0 ${className}`.trim()}
  >
    {LINKS.map(({ key, Icon, color, external, text }) => {
      const { label, url } = CONTACT[key]
      const newTab = external ? '（另開新視窗）' : ''
      return (
        <li key={key}>
          <a
            href={url}
            className="contact-link d-inline-flex align-items-center gap-2 text-decoration-none"
            style={{ color }}
            aria-label={showText ? undefined : `${label}：${text}${newTab}`}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon aria-hidden="true" focusable="false" style={{ fontSize: size }} />
            {showText && (
              <span className="text-body">
                <span className="d-block small text-body-secondary">{label}</span>
                {text}
                {newTab && <span className="visually-hidden">{newTab}</span>}
              </span>
            )}
          </a>
        </li>
      )
    })}
  </ul>
)

export default ContactLinks

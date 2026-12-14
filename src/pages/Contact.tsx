import ContactLinks from '../components/ContactLinks'
import { LOCATIONS } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { PAGES } from '../seo'

const Contact = () => {
  usePageMeta(PAGES.contact)

  return (
    <div className="container py-5 text-center">
      <h1 className="mb-3">聯絡與預約</h1>
      <p className="mb-4">目前採預約制，歡迎透過 Instagram 私訊、LINE 或電話與我們聯繫。</p>

      <ContactLinks size="2rem" showText className="mb-5" />

      <section aria-labelledby="location-heading" className="mx-auto contact-locations">
        <h2 id="location-heading" className="h4 mb-3">
          服務據點
        </h2>
        <div className="row g-3">
          {LOCATIONS.map(({ city, detail }) => (
            <div className="col-12 col-sm-6" key={city}>
              <div className="card h-100">
                <div className="card-body">
                  <h3 className="h5 card-title">{city}</h3>
                  <address className="card-text mb-0">{detail}</address>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="notes-heading"
        className="mx-auto contact-locations mt-5 text-start"
      >
        <h2 id="notes-heading" className="h5">
          預約時請告訴我們
        </h2>
        <ul>
          <li>想除毛的部位</li>
          <li>希望的日期、時段與據點（台中或斗六）</li>
          <li>是否為第一次體驗（新客享 8 折）</li>
        </ul>
      </section>
    </div>
  )
}

export default Contact

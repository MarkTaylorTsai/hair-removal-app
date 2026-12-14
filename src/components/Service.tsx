import { Link } from 'react-router-dom'
import menuForMen from '../assets/images/BoyMenu.webp'
import menuForWomen from '../assets/images/GirlMenu.webp'

const MENUS = [
  { src: menuForWomen, title: '女性除毛價目表' },
  { src: menuForMen, title: '男性除毛價目表' },
]

// Price-list images as posted on social media. The same prices are also
// on the Services page as text.
const Service = () => (
  <section className="mb-5" aria-labelledby="service-heading">
    <h2 id="service-heading" className="mb-4">
      服務價目表
    </h2>
    <div className="row g-4 justify-content-center">
      {MENUS.map(({ src, title }) => (
        <figure className="col-12 col-md-6 col-lg-5 mb-0" key={title}>
          <figcaption className="mb-2 fw-semibold">{title}</figcaption>
          <img
            src={src}
            alt={`${title}（文字版請見服務價目頁）`}
            width="960"
            height="1706"
            loading="lazy"
            decoding="async"
            className="img-fluid rounded shadow-sm"
          />
        </figure>
      ))}
    </div>
    <Link to="/services" className="btn btn-outline-primary mt-4">
      查看文字版價目表
    </Link>
  </section>
)

export default Service

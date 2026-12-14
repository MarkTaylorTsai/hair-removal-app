import { Link } from 'react-router-dom'
import bannerImg from '../assets/images/Banner.webp'
import Service from '../components/Service'
import Comparison from '../components/Comparison'
import { BRAND, PROMOTIONS } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { PAGES } from '../seo'

const Home = () => {
  usePageMeta(PAGES.home)

  return (
    <div className="text-center">
      {/* The banner is the largest above-the-fold image, so load it first. */}
      <img
        src={bannerImg}
        alt={`${BRAND.name} 形象橫幅`}
        width="1914"
        height="1078"
        fetchPriority="high"
        className="banner d-block w-100 h-auto mb-4"
      />

      <div className="container">
        <div className="my-4">
          <hr className="divider mx-auto mb-3" />
          <h1 className="h2 text-body-secondary mb-3">
            歡迎來到
            <br />
            {BRAND.name}
          </h1>
          <hr className="divider mx-auto mt-3" />
        </div>

        <p className="lead">我們提供專業的除毛服務，讓您擁有光滑肌膚。</p>
        <p className="mb-1">男女皆可預約，服務範圍從臉部、手腳到私密處。</p>
        <ul className="list-inline text-brand fw-semibold mb-4">
          {PROMOTIONS.map((promo) => (
            <li key={promo} className="list-inline-item mx-2">
              <span aria-hidden="true">✨ </span>
              {promo}
            </li>
          ))}
        </ul>
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          <Link to="/contact" className="btn btn-primary btn-lg">
            立即預約
          </Link>
          <Link to="/services" className="btn btn-outline-dark btn-lg">
            查看價目
          </Link>
        </div>

        <Service />
        <Comparison />
      </div>
    </div>
  )
}

export default Home

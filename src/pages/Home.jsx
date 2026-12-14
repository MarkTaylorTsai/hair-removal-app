import { Link } from 'react-router-dom'
import bannerImg from '../assets/images/Banner.jpg'
import Service from '../components/Service'
import Comparison from '../components/Comparison'
import { BRAND, PROMOTIONS } from '../data/site'

const Home = () => (
  <div className="text-center">
    <img
      src={bannerImg}
      alt={`${BRAND.name} 形象橫幅`}
      width="1914"
      height="1078"
      className="banner d-block w-100 h-auto mb-4"
    />

    <div className="container">
      <div className="my-4">
        <hr className="divider mx-auto mb-3" />
        <h1 className="h2 text-secondary mb-3">
          歡迎來到
          <br />
          {BRAND.name}
        </h1>
        <hr className="divider mx-auto mt-3" />
      </div>

      <p className="lead">我們提供專業的除毛服務，讓您擁有光滑肌膚。</p>
      <p className="mb-1">男女皆可預約，服務範圍從臉部、手腳到私密處。</p>
      <ul className="list-inline text-primary fw-semibold mb-4">
        {PROMOTIONS.map((promo) => (
          <li key={promo} className="list-inline-item mx-2">
            ✨ {promo}
          </li>
        ))}
      </ul>
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
        <Link to="/contact" className="btn btn-primary btn-lg">
          立即預約
        </Link>
        <Link to="/services" className="btn btn-outline-secondary btn-lg">
          查看價目
        </Link>
      </div>

      <Service />
      <Comparison />
    </div>
  </div>
)

export default Home

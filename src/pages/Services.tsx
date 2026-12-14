import { Link } from 'react-router-dom'
import PriceTable from '../components/PriceTable'
import { PRICE_LISTS, PROMOTIONS } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'
import { PAGES } from '../seo'

const Services = () => {
  usePageMeta(PAGES.services)

  return (
    <div className="container py-5">
      <h1 className="text-center mb-2">除毛活動價目表</h1>
      <p className="text-center text-body-secondary mb-4">
        價格以新台幣計，實際價格以預約時確認為準。
      </p>

      <div className="row g-4 mb-4">
        {PRICE_LISTS.map((list) => (
          <div className="col-12 col-md-6" key={list.id}>
            <PriceTable list={list} />
          </div>
        ))}
      </div>

      <section className="text-center" aria-labelledby="promo-heading">
        <h2 id="promo-heading" className="h5">
          固定優惠
        </h2>
        <ul className="list-unstyled mb-4">
          {PROMOTIONS.map((promo) => (
            <li key={promo}>{promo}</li>
          ))}
        </ul>
        <Link to="/contact" className="btn btn-primary">
          預約除毛
        </Link>
      </section>
    </div>
  )
}

export default Services

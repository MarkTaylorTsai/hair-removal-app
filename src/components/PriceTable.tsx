import { formatPrice, type PriceItem, type PriceList } from '../data/site'

const Rows = ({ items }: { items: PriceItem[] }) => (
  <tbody>
    {items.map((item) => (
      <tr key={item.name}>
        <th scope="row" className="fw-normal">
          {item.name}
        </th>
        <td className="text-end">{formatPrice(item.price)}</td>
      </tr>
    ))}
  </tbody>
)

const PriceTable = ({ list }: { list: PriceList }) => (
  <section className="card h-100 shadow-sm" aria-labelledby={`price-${list.id}`}>
    <div className="card-body">
      <h2 id={`price-${list.id}`} className="h4 card-title text-center mb-3">
        {list.title}
      </h2>
      <table className="table table-sm align-middle mb-3">
        <caption className="visually-hidden">{list.title}（新台幣）</caption>
        <thead>
          <tr>
            <th scope="col">部位</th>
            <th scope="col" className="text-end">
              價格
            </th>
          </tr>
        </thead>
        <Rows items={list.items} />
      </table>
      <h3 id={`addons-${list.id}`} className="h6 text-body-secondary">
        加購區
      </h3>
      <table className="table table-sm align-middle mb-0" aria-labelledby={`addons-${list.id}`}>
        <Rows items={list.addOns} />
      </table>
    </div>
  </section>
)

export default PriceTable

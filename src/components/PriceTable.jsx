import { formatPrice } from '../data/site'

const PriceTable = ({ list }) => (
  <section className="card h-100 shadow-sm" aria-labelledby={`price-${list.id}`}>
    <div className="card-body">
      <h2 id={`price-${list.id}`} className="h4 card-title text-center mb-3">
        {list.title}
      </h2>
      <table className="table table-sm align-middle mb-3">
        <thead>
          <tr>
            <th scope="col">部位</th>
            <th scope="col" className="text-end">
              價格
            </th>
          </tr>
        </thead>
        <tbody>
          {list.items.map((item) => (
            <tr key={item.name}>
              <td>{item.name}</td>
              <td className="text-end">{formatPrice(item.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 className="h6 text-secondary">加購區</h3>
      <table className="table table-sm align-middle mb-0">
        <tbody>
          {list.addOns.map((item) => (
            <tr key={item.name}>
              <td>{item.name}</td>
              <td className="text-end">{formatPrice(item.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
)

export default PriceTable

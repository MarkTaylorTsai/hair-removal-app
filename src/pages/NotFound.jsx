import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="container py-5 text-center">
    <h1 className="mb-3">找不到這個頁面</h1>
    <p className="mb-4">網址可能有誤，或頁面已經移除。</p>
    <Link to="/" className="btn btn-primary">
      回到首頁
    </Link>
  </div>
)

export default NotFound

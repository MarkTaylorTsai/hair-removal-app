import comparison1 from '../assets/images/Comparison.webp'
import comparison2 from '../assets/images/Comparison-2.webp'
import comparison3 from '../assets/images/Ad.webp'

const PHOTOS = [
  { src: comparison1, alt: '除毛前後對比照 1' },
  { src: comparison2, alt: '除毛前後對比照 2' },
  { src: comparison3, alt: '男生八字鬍、下巴鬍除毛前後對比' },
]

const Comparison = () => (
  <section className="mb-5" aria-labelledby="comparison-heading">
    <h2 id="comparison-heading" className="mb-4">
      效果對比
    </h2>
    <div className="row g-4 justify-content-center">
      {PHOTOS.map(({ src, alt }) => (
        <div className="col-12 col-sm-6 col-lg-4" key={src}>
          <img
            src={src}
            alt={alt}
            width="960"
            height="1706"
            loading="lazy"
            decoding="async"
            className="img-fluid rounded shadow-sm"
          />
        </div>
      ))}
    </div>
  </section>
)

export default Comparison

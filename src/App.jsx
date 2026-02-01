import { useEffect, useMemo, useState } from 'react'
import { createClient } from 'contentful'
import './App.css'

const WHATSAPP_NUMBER = '6289635602518'
const WHATSAPP_TEXT =
  'Halo Men Parfume, saya mau konsultasi dan beli parfum yang cocok untuk karakter saya.'

export default function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeProduct, setActiveProduct] = useState(null)

  const client = useMemo(
    () =>
      createClient({
        space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
        accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
      }),
    []
  )

  const toPlainText = (node) => {
    if (!node) return ''
    if (typeof node === 'string') return node
    if (Array.isArray(node)) return node.map(toPlainText).join(' ').trim()
    if (typeof node === 'object') {
      if (node.value) return String(node.value)
      if (node.content) return toPlainText(node.content)
    }
    return ''
  }

  const formatPrice = (value) => {
    if (value === null || value === undefined || value === '') return ''
    const numberValue = Number(value)
    if (Number.isNaN(numberValue)) return String(value)
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(numberValue)
  }

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const response = await client.getEntries({
          content_type: import.meta.env.VITE_CONTENTFUL_CONTENT_TYPE,
          select:
            'sys.id,fields.name,fields.description,fields.price,fields.category,fields.image,fields.featured',
        })
        if (!active) return
        const mapped = (response.items || []).map((entry) => {
          const fields = entry.fields || {}
          const imageField = fields.image
          const imageUrl = typeof imageField === 'string' ? imageField : ''
          const description = toPlainText(fields.description)
          const featuredRaw = fields.featured
          const featured =
            typeof featuredRaw === 'string'
              ? ['true', '1', 'yes', 'ya'].includes(featuredRaw.toLowerCase())
              : Boolean(featuredRaw)
          return {
            id: entry.sys?.id,
            name: fields.name,
            description,
            price: formatPrice(fields.price),
            category: fields.category,
            image: imageUrl,
            featured,
          }
        })
        setItems(mapped)
      } catch (err) {
        console.error('Contentful error:', err)
        setError(
          `Produk gagal dimuat. ${
            err?.message ? `Detail: ${err.message}` : 'Coba refresh sebentar lagi.'
          }`
        )
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    return () => {
      active = false
    }
  }, [client])

  const featured = items.filter((item) => item.featured)
  const regular = items.filter((item) => !item.featured)

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_TEXT
  )}`

  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <div className="brand">
            <i className="fa-solid fa-crown" aria-hidden="true"></i>
            <span>Men Parfume</span>
          </div>
          <a className="nav-link" href="#produk">
            Koleksi
          </a>
        </nav>

        <div className="hero-content">
          <div>
            <div className="eyebrow-row">
              <p className="eyebrow">Attention</p>
              <span className="aida-tag">A</span>
            </div>
            <h1>Aroma yang membuat Anda langsung dikenali.</h1>
            <p className="lead">
              Men Parfume menghadirkan parfum pria berkarakter kuat: elegan, maskulin,
              dan membekas. Sekali semprot, orang tahu Anda berbeda.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#produk">
                <i className="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                Lihat Koleksi
              </a>
              <a className="btn ghost" href="#alasan">
                <i className="fa-solid fa-compass" aria-hidden="true"></i>
                Kenapa Kami
              </a>
            </div>
            <div className="hero-badges">
              <span>
                <i className="fa-solid fa-shield" aria-hidden="true"></i>
                Tahan lama
              </span>
              <span>
                <i className="fa-solid fa-vial" aria-hidden="true"></i>
                Formula unik
              </span>
              <span>
                <i className="fa-solid fa-star" aria-hidden="true"></i>
                Karakter kuat
              </span>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-top">
              <p>Diracik untuk impresi pertama yang kuat</p>
              <div className="pulse"></div>
            </div>
            <h3>3 Lapisan Aroma, 1 Identitas</h3>
            <ul>
              <li>
                <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                Top notes yang langsung menarik perhatian
              </li>
              <li>
                <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                Middle notes maskulin yang elegan
              </li>
              <li>
                <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
                Base notes hangat yang melekat lama
              </li>
            </ul>
          </div>
        </div>
      </header>

      <section id="alasan" className="section why">
        <div className="section-title">
          <div className="eyebrow-row">
            <p className="eyebrow">Interest</p>
            <span className="aida-tag">I</span>
          </div>
          <h2>Kenapa Men Parfume terasa beda dari yang lain?</h2>
          <p>
            Kami tidak menjual aroma generik. Kami membangun identitas: cocok untuk
            pertemuan pertama, meeting penting, sampai malam spesial.
          </p>
        </div>
        <div className="grid-3">
          <article>
            <i className="fa-solid fa-layer-group" aria-hidden="true"></i>
            <h3>Karakter Berlapis</h3>
            <p>Aroma berkembang perlahan, tidak menghilang setelah 1 jam.</p>
          </article>
          <article>
            <i className="fa-solid fa-gem" aria-hidden="true"></i>
            <h3>Formula Premium</h3>
            <p>Komposisi berkelas yang nyaman di hidung, tidak menusuk.</p>
          </article>
          <article>
            <i className="fa-solid fa-user-tie" aria-hidden="true"></i>
            <h3>Maskulin Modern</h3>
            <p>Cocok untuk pria profesional, kreatif, dan berani tampil beda.</p>
          </article>
        </div>
      </section>

      <section className="section specs">
        <div className="section-title">
          <div className="eyebrow-row">
            <p className="eyebrow">Desire</p>
            <span className="aida-tag">D</span>
          </div>
          <h2>Alasan kuat sebelum Anda memutuskan</h2>
          <p>Transparan dari bisnis sampai data agar keputusan Anda makin yakin.</p>
        </div>
        <div className="grid-4">
          <article>
            <h3>Bisnis</h3>
            <p>Stok terbatas agar kualitas tetap konsisten di setiap batch.</p>
          </article>
          <article>
            <h3>Desain</h3>
            <p>Botol minimalis, maskulin, dan premium untuk tampil percaya diri.</p>
          </article>
          <article>
            <h3>Teknis</h3>
            <p>Tahan lama dengan projection pas untuk ruangan kerja.</p>
          </article>
          <article>
            <h3>Data</h3>
            <p>Dirancang dari feedback pria urban aktif di keseharian.</p>
          </article>
        </div>
      </section>

      <section id="produk" className="section products">
        <div className="section-title">
          <div className="eyebrow-row">
            <p className="eyebrow">Desire</p>
            <span className="aida-tag">D</span>
          </div>
          <h2>Koleksi Men Parfume</h2>
          <p>Pilih aroma yang paling menggambarkan diri Anda.</p>
        </div>

        {loading && <p className="state">Memuat koleksi terbaik...</p>}
        {error && <p className="state error">{error}</p>}

        {!loading && !error && (
          <>
            {featured.length > 0 && (
              <div className="featured">
                <h3>Featured</h3>
                <div className="grid-3">
                  {featured.map((item) => (
                    <article key={item.id} className="product-card featured-card">
                      {item.image && (
                        <div className="product-image">
                          <img src={item.image} alt={item.name} loading="lazy" />
                        </div>
                      )}
                      <div>
                        <div className="product-header">
                          <h4>{item.name}</h4>
                          <span className="price">{item.price}</span>
                        </div>
                        <p>{item.description}</p>
                        <div className="product-meta">
                          <span className="chip">{item.category}</span>
                          <span className="chip strong">
                            <i className="fa-solid fa-crown" aria-hidden="true"></i>
                            Signature
                          </span>
                        </div>
                        <button
                          className="btn detail"
                          type="button"
                          onClick={() => setActiveProduct(item)}
                        >
                          <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                          Lihat Detail
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <div className="grid-3">
              {regular.map((item) => (
                <article key={item.id} className="product-card">
                  {item.image && (
                    <div className="product-image">
                      <img src={item.image} alt={item.name} loading="lazy" />
                    </div>
                  )}
                  <div>
                    <div className="product-header">
                      <h4>{item.name}</h4>
                      <span className="price">{item.price}</span>
                    </div>
                    <p>{item.description}</p>
                    <div className="product-meta">
                      <span className="chip">{item.category}</span>
                    </div>
                    <button
                      className="btn detail"
                      type="button"
                      onClick={() => setActiveProduct(item)}
                    >
                      <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                      Lihat Detail
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="section social-proof">
        <div className="section-title">
          <div className="eyebrow-row">
            <p className="eyebrow">Desire</p>
            <span className="aida-tag">D</span>
          </div>
          <h2>Social proof dari pelanggan kami</h2>
        </div>
        <div className="grid-3">
          <article>
            <p>"Baru semprot 2x, teman kantor wanita langsung BIRAHI !!!"</p>
            <span>- Figo, Bandung</span>
          </article>
          <article>
            <p>"Aromanya berkelas tapi tetap nyaman dipakai seharian."</p>
            <span>- Andra, Bandung</span>
          </article>
          <article>
            <p>"Dipakai meeting jadi lebih pede. Projection-nya pas."</p>
            <span>- Hadi, Surabaya</span>
          </article>
          <article>
            <p>"Cocok buat daily use, wangi tetap tahan sampai malam."</p>
            <span>- Fikri, Bekasi</span>
          </article>
          <article>
            <p>"Aromanya beda, tidak pasaran. Banyak yang nanya parfumnya."</p>
            <span>- Gilang, Depok</span>
          </article>
          <article>
            <p>"Packaging rapi dan premium, cocok untuk hadiah."</p>
            <span>- Dimas, Tangerang</span>
          </article>
        </div>
      </section>

      <section className="section cta">
        <div>
          <div className="eyebrow-row">
            <p className="eyebrow">Action</p>
            <span className="aida-tag">A</span>
          </div>
          <h2>Siap pilih aroma yang jadi ciri khas Anda?</h2>
          <p>
            Klik tombol di bawah. Kami bantu pilihkan varian yang cocok dengan gaya
            hidup Anda, langsung via WhatsApp.
          </p>
        </div>
        <a className="btn primary" href={whatsappLink} target="_blank" rel="noreferrer">
          <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
          Chat WhatsApp Sekarang
        </a>
      </section>

      {activeProduct && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            <button
              className="modal-close"
              type="button"
              aria-label="Tutup"
              onClick={() => setActiveProduct(null)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <div className="modal-grid">
              {activeProduct.image && (
                <div className="modal-image">
                  <img src={activeProduct.image} alt={activeProduct.name} />
                </div>
              )}
              <div className="modal-content">
                <p className="eyebrow">Detail Produk</p>
                <h3>{activeProduct.name}</h3>
                <p>{activeProduct.description}</p>
                <div className="modal-meta">
                  <span className="chip">{activeProduct.category}</span>
                  <span className="price">{activeProduct.price}</span>
                </div>
                <a
                  className="btn primary"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                  Konsultasi & Beli
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

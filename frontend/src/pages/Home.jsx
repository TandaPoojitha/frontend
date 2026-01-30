
import { useState, useEffect } from 'react'

function Home() {

  const [product, setproduct] = useState([])

  const BACKEND_API = import.meta.env.VITE_BACKEND_API

  useEffect(() => {
    async function apicall(){
      try{
        let response= await fetch(`${BACKEND_API}/products`)
        let result= await response.json()
        setproduct(result)
      }catch(err){
        console.error('products fetch failed', err)
      }
    }
    apicall();
  }, [BACKEND_API])

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <h2>Discover stylish finds</h2>
            <p>Curated products with an aesthetic touch — handpicked for you.</p>
          </div>
          <div>
            <button className="btn-primary">Shop Latest</button>
          </div>
        </div>
      </section>

      <main className="container">
        <h3 className="section-title">Featured Products</h3>
        <div className="product-grid">
          {product.map((p) => (
            <article key={p.id} className="product-card">
              <div className="product-image">
                <img src={p.image} alt={p.title} />
              </div>
              <div className="product-title">{p.title.length>40? p.title.slice(0,40)+'...': p.title}</div>
              <div className="product-meta">
                <div className="product-price">${p.price}</div>
                <button className="add-btn">Add</button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}

export default Home


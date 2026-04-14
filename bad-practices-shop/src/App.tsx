import { useMemo, useState } from 'react'
import './index.css'
import type { UserRole } from './domain/types'
import { useStore } from './presentation/hooks/useStore'
import { ShopFacade } from './application/services/ShopFacade'
import { storeRepository } from './domain/repositories/StoreRepository'

function App() {
  const { products, cart, audit, getProduct } = useStore();

  const [role, setRole] = useState<UserRole>('guest')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [search, setSearch] = useState('')
  const [coupon, setCoupon] = useState('')
  const [shippingType, setShippingType] = useState('normal')
  const [message, setMessage] = useState('Welcome to Neon Shop!')
  
  const [newProductName, setNewProductName] = useState('')
  const [newProductCategory, setNewProductCategory] = useState('tech')
  const [newProductPrice, setNewProductPrice] = useState('')
  const [newProductStock, setNewProductStock] = useState('')

  const visibleProducts = useMemo(() => {
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase()),
    )
  }, [search, products])

  function login() {
    if (!email || !password) {
      setMessage('Email and password are required.')
      return
    }

    if (email.includes('admin')) {
      setRole('admin')
      storeRepository.logAudit(`admin login: ${email}`)
      setMessage('Logged as admin.')
      return
    }

    setRole('customer')
    storeRepository.logAudit(`customer login: ${email}`)
    setMessage('Logged as customer.')
  }

  function logout() {
    setRole('guest')
    setEmail('')
    setPassword('')
    setMessage('Logged out.')
  }

  function handleAddToCart(productId: number) {
    const msg = ShopFacade.addToCart(productId, role)
    setMessage(msg)
  }

  function handleRemoveFromCart(productId: number) {
    const msg = ShopFacade.removeFromCart(productId)
    setMessage(msg)
  }

  function handlePlaceOrder() {
    const res = ShopFacade.placeOrder(coupon, shippingType)
    setMessage(res.message)
    if (res.success) {
      setCoupon('')
    }
  }

  function handleCreateProduct() {
    const msg = ShopFacade.createProduct(
      newProductName,
      newProductCategory,
      newProductPrice,
      newProductStock,
      role
    )
    setMessage(msg)
    if (msg === 'Product created.') {
      setNewProductName('')
      setNewProductPrice('')
      setNewProductStock('')
    }
  }

  const subtotal = ShopFacade.calculateSubtotal()
  const discount = ShopFacade.calculateDiscount(subtotal, coupon)
  const shipping = ShopFacade.calculateShipping(subtotal, shippingType, coupon)
  const total = subtotal - discount + shipping

  return (
    <div className="page">
      <header className="hero">
        <p className="badge">Design Patterns Training Project</p>
        <h1>Neon Shop</h1>
        <p>Functional demo intentionally built with bad practices to be refactored by students.</p>
      </header>

      <section className="panel">
        <h2>1) Login</h2>
        <div className="row">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email (use admin@... for admin role)"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="password"
          />
          <button onClick={login}>Login</button>
          <button onClick={logout} className="ghost">Logout</button>
        </div>
        <p className="small">Current role: {role}</p>
      </section>

      <section className="layout">
        <article className="panel">
          <h2>2) Catalog</h2>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="search product or category"
          />

          <div className="grid">
            {visibleProducts.map((p) => (
              <div className="card" key={p.id}>
                <p className="tag">{p.category.toUpperCase()}</p>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <p>
                  <strong>${p.price}</strong> | Stock: {p.stock}
                </p>
                <button onClick={() => handleAddToCart(p.id)}>Add to cart</button>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <h2>3) Cart / Checkout</h2>

          <div className="list">
            {cart.length === 0 ? (
              <p>Cart is empty.</p>
            ) : (
              cart.map((item) => {
                const product = getProduct(item.productId)
                if (!product) return null

                return (
                  <div className="item" key={item.productId}>
                    <div>
                      <p>{product.name}</p>
                      <p className="small">Qty: {item.qty}</p>
                    </div>
                    <button onClick={() => handleRemoveFromCart(item.productId)} className="ghost">
                      Remove 1
                    </button>
                  </div>
                )
              })
            )}
          </div>

          <div className="row wrap">
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value.toUpperCase())}
              placeholder="Coupon: PROMO10 | PROMO20 | FREESHIP | BOOK5"
            />
            <select value={shippingType} onChange={(e) => setShippingType(e.target.value)}>
              <option value="normal">Normal shipping</option>
              <option value="express">Express shipping</option>
              <option value="pickup">Store pickup</option>
            </select>
          </div>

          <div className="totals">
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Discount: -${discount.toFixed(2)}</p>
            <p>Shipping: +${shipping.toFixed(2)}</p>
            <p><strong>Total: ${total.toFixed(2)}</strong></p>
          </div>

          <button onClick={handlePlaceOrder}>Place order</button>
        </article>
      </section>

      <section className="layout">
        <article className="panel">
          <h2>4) Admin: Create Product</h2>
          <div className="row wrap">
            <input
              value={newProductName}
              onChange={(e) => setNewProductName(e.target.value)}
              placeholder="product name"
            />
            <select
              value={newProductCategory}
              onChange={(e) => setNewProductCategory(e.target.value)}
            >
              <option value="tech">tech</option>
              <option value="home">home</option>
              <option value="books">books</option>
            </select>
            <input
              value={newProductPrice}
              onChange={(e) => setNewProductPrice(e.target.value)}
              placeholder="price"
            />
            <input
              value={newProductStock}
              onChange={(e) => setNewProductStock(e.target.value)}
              placeholder="stock"
            />
            <button onClick={handleCreateProduct}>Create</button>
          </div>
          <p className="small">Only admin should use this section.</p>
        </article>

        <article className="panel">
          <h2>5) Audit Log (last 8)</h2>
          <div className="list">
            {[...audit].slice(-8).reverse().map((entry, idx) => (
              <p key={`${entry}-${idx}`} className="small">
                {entry}
              </p>
            ))}
          </div>
        </article>
      </section>

      <footer className="status">{message}</footer>
    </div>
  )
}

export default App

import {useState, useEffect} from 'react'
import './App.css'

//write your code here
const App = () => {
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState(null)
  const [cart, setCart] = useState({})

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(
          'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
        )
        const data = await response.json()
        setCategories(data[0].table_menu_list || [])
        setActiveCategory(data[0].table_menu_list[0]?.menu_category)
      } catch (err) {
        console.log('Error fetching data', err)
      }
    }
    fetchMenu()
  }, [])

  const handleQuantity = (dishId, change) => {
    setCart(prev => {
      const newQty = (prev[dishId] || 0) + change
      if (newQty <= 0) {
        const updated = {...prev}
        delete updated[dishId]
        return updated
      }
      return {...prev, [dishId]: newQty}
    })
  }

  const totalCartItems = Object.values(cart).reduce((a, b) => a + b, 0)

  return (
    <div className="app-conatiner">
      <nav className="navbar">
        <h1 className="logo">UNI Resto Cafe</h1>
        <div className="cart">
          <img
            src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
            alt="cart"
            className="cart-icon"
          />
          {totalCartItems > 0 && (
            <span className="cart-count">{totalCartItems}</span>
          )}
        </div>
      </nav>

      <div className="tabs">
        {categories.map(cat => (
          <button
            key={cat.menu_category_id}
            className={`tab ${
              activeCategory === cat.menu_category ? 'active' : ''
            }`}
            onClick={() => setActiveCategory(cat.menu_category)}
          >
            {cat.menu_category}
          </button>
        ))}
      </div>

      <div className="dish-list">
        {categories
          .find(cat => cat.menu_category === activeCategory)
          ?.category_dishes.map(dish => (
            <div key={dish.dish_id} className="dish-card">
              <div className="dish-info">
                <h3>{dish.dish_name}</h3>
                <p className="price">SAR {dish.dish_price}</p>
                <p className="desc">{dish.dish_description}</p>
                {dish.addonCat?.length > 0 && (
                  <p className="customize">Customizations available</p>
                )}
                <p className="calories">{dish.dish_calories} calories</p>
                <div className="qty-controls">
                  <button onClick={() => handleQuantity(dish.dishId, -1)}>
                    -
                  </button>
                  <span>{cart[dish.dish_id || 0]}</span>
                  <button onClick={() => handleQuantity(dish.dish_id, 1)}>
                    +
                  </button>
                </div>
              </div>
              <img src={dish.dish_image} alt={dish.dish_name} />
            </div>
          ))}
      </div>
    </div>
  )
}

export default App

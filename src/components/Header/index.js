import {AiOutlineShoppingCart} from 'react-icons/ai'
import './index.css'

const Header = props => {
  const {cartCount, restaurantName} = props

  return (
    <div className="headerContainer">
      <h1 className="headerLogoName">{restaurantName}</h1>

      <div className="cartIconAndMyOrdersContainer">
        <p className="myOrders">My Orders</p>

        <AiOutlineShoppingCart className="cartIcon" />

        <div className="cartCountContainer">
          <p className="cartCount">{cartCount}</p>
        </div>
      </div>
    </div>
  )
}

export default Header

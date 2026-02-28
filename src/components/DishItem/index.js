import './index.css'

const DishItem = props => {
  const {dish, count, incrementBtn, decrementBtn} = props

  return (
    <li className="FoodItemContainer">
      <div className="dishTypeAndDetailsContainer">
        {dish.dishType === 1 ? (
          <div className="nonveg-box">
            <div className="nonveg-dot"></div>
          </div>
        ) : (
          <div className="veg-box">
            <div className="veg-dot"></div>
          </div>
        )}

        <div>
          <h1 className="dishName">{dish.dishName}</h1>

          <p className="dishPrice">
            {dish.dishCurrency} {dish.dishPrice}
          </p>

          <p className="dishDescription">{dish.dishDescription}</p>

          {dish.dishAvailability ? (
            <div className="buttonAndCountContainer">
              <button
                type="button"
                className="minusPlusBtn"
                onClick={() => decrementBtn(dish.dishId)}
              >
                -
              </button>

              <p className="itemCount">{count}</p>

              <button
                type="button"
                className="minusPlusBtn"
                onClick={() => incrementBtn(dish.dishId)}
              >
                +
              </button>
            </div>
          ) : (
            <p className="notAvailable">Not available</p>
          )}

          {dish.addonCat.length > 0 && (
            <p className="customization">Customizations available</p>
          )}
        </div>
      </div>

      <div className="dishCaloriesAndImageContainer">
        <p className="dishCalories">{dish.dishCalories} calories</p>

        <img src={dish.dishImage} alt={dish.dishName} className="dishImage" />
      </div>
    </li>
  )
}

export default DishItem

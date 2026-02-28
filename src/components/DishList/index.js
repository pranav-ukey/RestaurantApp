import DishItem from '../DishItem'
import './index.css'

const DishList = props => {
  const {dishes = [], itemCounts, incrementBtn, decrementBtn} = props

  return (
    <ul className="FoodCategoryContainer">
      {dishes.map(eachDish => (
        <DishItem
          key={eachDish.dishId}
          dish={eachDish}
          count={itemCounts[eachDish.dishId] || 0}
          incrementBtn={incrementBtn}
          decrementBtn={decrementBtn}
        />
      ))}
    </ul>
  )
}

export default DishList

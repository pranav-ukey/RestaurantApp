import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Header from './components/Header'
import MenuTabs from './components/MenuTabs'
import DishList from './components/DishList'
import './App.css'

class App extends Component {
  state = {
    menuList: [],
    activeMenuCategory: '',
    itemCounts: {},
    isLoading: true,
    restaurantName: ''
  }

  componentDidMount() {
    this.getMenuList()
  }

  getMenuList = async () => {
    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )
    const data = await response.json()

    const updatedData = data.map(eachItem => ({
      tableMenuList: eachItem.table_menu_list.map(eachMenu => ({
        categoryDishes: eachMenu.category_dishes.map(eachCategoryDish => ({
          addonCat: eachCategoryDish.addonCat,
          dishId: eachCategoryDish.dish_id,
          dishAvailability: eachCategoryDish.dish_Availability,
          dishType: eachCategoryDish.dish_Type,
          dishCalories: eachCategoryDish.dish_calories,
          dishCurrency: eachCategoryDish.dish_currency,
          dishDescription: eachCategoryDish.dish_description,
          dishImage: eachCategoryDish.dish_image,
          dishName: eachCategoryDish.dish_name,
          dishPrice: eachCategoryDish.dish_price,
        })),
        menuCategory: eachMenu.menu_category,
        menuCategoryId: eachMenu.menu_category_id,
      })),
    }))

    this.setState({
      menuList: updatedData,
      activeMenuCategory: updatedData[0]?.tableMenuList[0]?.menuCategory,
      isLoading: false,
      restaurantName: data[0].restaurant_name
    })
  }

  onClickMenuCategory = category => {
    this.setState({activeMenuCategory: category})
  }

  incrementBtn = id => {
    this.setState(prevState => ({
      itemCounts: {
        ...prevState.itemCounts,
        [id]: (prevState.itemCounts[id] || 0) + 1,
      },
    }))
  }

  decrementBtn = id => {
    this.setState(prevState => {
      const currentCount = prevState.itemCounts[id] || 0

      if (currentCount > 0) {
        return {
          itemCounts: {
            ...prevState.itemCounts,
            [id]: currentCount - 1,
          },
        }
      }

      return null
    })
  }

  renderLoaderView = () => (
    <div className="loaderContainer">
      <Loader type="ThreeDots" height={50} width={50} color="#e36400" />
    </div>
  )

  render() {
    const {menuList, activeMenuCategory, itemCounts, isLoading, restaurantName} = this.state
    console.log(menuList)
    if (isLoading) {
      return this.renderLoaderView()
    }

    const cartCount = Object.values(itemCounts).reduce(
      (acc, value) => acc + value,
      0,
    )

    const categoryObj = menuList?.[0]?.tableMenuList?.find(
      each => each.menuCategory === activeMenuCategory,
    )
    console.log(restaurantName)

    return (
      <>
        <Header
          cartCount={cartCount}
          restaurantName={restaurantName}
        />

        <MenuTabs
          menuList={menuList}
          activeMenuCategory={activeMenuCategory}
          onClickMenuCategory={this.onClickMenuCategory}
        />

        <DishList
          dishes={categoryObj?.categoryDishes}
          itemCounts={itemCounts}
          incrementBtn={this.incrementBtn}
          decrementBtn={this.decrementBtn}
        />
      </>
    )
  }
}

export default App

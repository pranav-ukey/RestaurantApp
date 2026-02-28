import './index.css'

const MenuTabs = props => {
  const {menuList, activeMenuCategory, onClickMenuCategory} = props

  return (
    <ul className="tabContainer">
      {menuList?.[0]?.tableMenuList?.map(each => (
        <li key={each.menuCategoryId} className="tabItem">
          <button
            type="button"
            className={
              activeMenuCategory === each.menuCategory
                ? 'activeDishCategoryBtn'
                : 'dishCategoryBtn'
            }
            onClick={() => onClickMenuCategory(each.menuCategory)}
          >
            {each.menuCategory}
          </button>
        </li>
      ))}
    </ul>
  )
}

export default MenuTabs

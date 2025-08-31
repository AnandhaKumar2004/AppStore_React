import './index.css'

const TabItem = props => {
  const {detail, setActiveId, isActive} = props
  const {tabId, displayText} = detail

  const onSwitchTab = () => {
    setActiveId(tabId)
  }

  return (
    <li className="tabitem-container">
      <button
        type="button"
        onClick={onSwitchTab}
        className={isActive ? 'active' : 'inactive'}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem

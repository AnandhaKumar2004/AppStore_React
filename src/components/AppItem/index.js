import './index.css'

const AppItem = props => {
  const {detail} = props
  const {appName, imageUrl} = detail

  return (
    <li className="app-container">
      <img src={imageUrl} alt={appName} className="logo" />
      <p>{appName}</p>
    </li>
  )
}

export default AppItem

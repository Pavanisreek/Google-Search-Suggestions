// Write your code here
import './index.css'

const SuggestionItem = props => {
  const {googleDetails, updateValue} = props
  const {suggestion} = googleDetails

  const updatedV = () => {
    updateValue(suggestion)
  }

  return (
    <li className="liCon">
      <p className="para">{suggestion}</p>
      <button className="but" type="button" onClick={updatedV}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="imagee"
        />
      </button>
    </li>
  )
}

export default SuggestionItem

// Write your code here
import {Component} from 'react'

import SuggestionItem from '../SuggestionItem'

import './index.css'

class GoogleSuggestions extends Component {
  state = {searchInput: ''}

  updateValue = value => {
    this.setState({searchInput: value})
  }

  onChangeValue = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {searchInput} = this.state
    const {suggestionsList} = this.props

    const searchResults = suggestionsList.filter(e =>
      e.suggestion.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="con">
        <div className="con1">
          <img
            src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
            alt="google logo"
            className="image"
          />
          <div className="con2">
            <div className="con22">
              <img
                src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
                alt="search icon"
                className="image1"
              />
              <input
                type="search"
                value={searchInput}
                className="searchInput"
                placeholder="Search Google"
                onChange={this.onChangeValue}
              />
            </div>
            <ul className="ulCon">
              {searchResults.map(e => (
                <SuggestionItem
                  googleDetails={e}
                  key={e.id}
                  updateValue={this.updateValue}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default GoogleSuggestions

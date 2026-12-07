import * as React from 'react'

import animations from './animations.css'

/**
 * Floating text animation: every 250ms a few characters, picked at random
 * from the `text` prop, start floating up the screen. Each gets its own
 * duration, size and distance from the right edge, and is removed once its
 * animation has finished.
 */
class TextAnimation extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      items: [],
    }

    this.nextId = 0
    this.timeouts = []
  }

  componentDidMount() {
    this.interval = setInterval(() => this.spawn(), 250)
  }

  componentWillUnmount() {
    clearInterval(this.interval)
    this.timeouts.forEach(clearTimeout)
  }

  spawn() {
    let characters = Array.from(this.props.text)
    if ( !characters.length ) { return }

    let items = []
    for ( let i = 0; i < Math.floor(Math.random() * 5); i++ ) {
      let duration = Math.floor(Math.random() * 15) + 1
      items.push({
        id: this.nextId++,
        character: characters[Math.floor(Math.random() * characters.length)],
        duration: duration,
        offset: Math.floor(Math.random() * (48 - duration * 3)) + 3,
        size: 12 + (15 - duration),
      })
    }
    if ( !items.length ) { return }

    this.setState(state => ({items: state.items.concat(items)}))

    // Remove each character again once it has floated off the screen
    items.forEach(item => {
      this.timeouts.push(setTimeout(() => {
        this.setState(state => ({
          items: state.items.filter(other => other.id !== item.id),
        }))
      }, item.duration * 1000))
    })
  }

  render() {
    return (
      <div>
        {this.state.items.map(item => (
          <div
            key={item.id}
            className={animations[this.props.animation]}
            style={{
              right: `${item.offset}vw`,
              fontSize: `${item.size}px`,
              animationDuration: `${item.duration}s`,
            }}>
            <span>{item.character}</span>
          </div>
        ))}
      </div>
    )
  }
}

TextAnimation.defaultProps = {
  text: 'abcdefghijklmnopqrstuvwxyz0123456789',
  animation: 'floatUp',
}

export default TextAnimation

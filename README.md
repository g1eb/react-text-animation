# React component for a floating text animation

[![React component for a floating text animation: screenshot of the live demo](social-preview.png)](https://g1eb.github.io/react-text-animation/)

Desgined to provide a simple yet visually pleasing text animation.

Converted into a react component for your convenience :)

## Demo
Click <a href="https://g1eb.github.io/react-text-animation/" target="_blank">here</a> for a live demo.

## Installation

1) Install 'react-text-animation' with npm

```
npm install react-text-animation
```

2) Import `TextAnimation` in your component

```javascript
import TextAnimation from 'react-text-animation'
```

3) Render `TextAnimation` component

```html
<TextAnimation />
```

Characters picked at random from `text` float up the screen, a few at a time. To use your own set of characters:

```html
<TextAnimation text={'01'} />
```

### Properties

|Property        | Usage           | Default  | Required |
|:------------- |:-------------|:-----:|:-----:|
| text | Characters to pick from at random and float up the screen | 'a-z0-9' | no |

## Dependencies

* [react.js](https://reactjs.org/)

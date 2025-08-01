import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button, Col, Container, Row } from 'react-bootstrap'

function App() {

  const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  }

  return (
    <Container>
      <span>Counter</span>
      <h1>Current Count: <span>0</span></h1>
      <Row>
        <Col>
        <Button>Decrement</Button>
        </Col>
        <Col>
        <Button>Increment</Button>
        </Col>
        <Col>
        <Button>Reset</Button>
        </Col>
      </Row>
        <label htmlFor='step-input'>Step Value:</label>
        <input id='step-input' type='number' value='1'/>
      <p>Changes Saved</p>
      <h2>Count History:</h2>
      <ul>

      </ul>
    </Container>
  )
}

export default App

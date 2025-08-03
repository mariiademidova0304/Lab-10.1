import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button, Col, Container, Row } from 'react-bootstrap'

function App() {

  const [count, setCount] = useState<number>(0);
  const [step, setStep] = useState<number>(1);
  const [counts, setCounts] = useState<number[]>([0]);
  //was struggline with stale data in useEffect, stackoverflow suggested using useRef to get the current value
  const refCount = useRef<number>(count);
  const refStep = useRef<number>(step);
//using useEffect to always update reference(?) to current value when the count changes
  useEffect(() => {refCount.current = count}, [count])
  useEffect(() => {refStep.current = step}, [step])

  const handleIncrement = () => {
    setCount(prevCount => prevCount + step);
    setCounts((prevCounts) => {
      return [...prevCounts, count + step]
    })
  }

  const handleDecrement = () => {
    setCount(prevCount => prevCount - step);
    setCounts((prevCounts) => {
      return [...prevCounts, count - step]
    })
  }

  const handleStepChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value === '') {
      setStep(1);
    } else {
      setStep(Number(event.target.value))
    }
  }

  
  useEffect(() => {
    const handleCalcByKeyDown = (event: KeyboardEvent) => {
      console.log(event.key)
      if (event.key === 'ArrowUp') {
        setCount(refCount.current + refStep.current);
        setCounts((prevCounts) => {
          return [...prevCounts, refCount.current + refStep.current]
        })
      } if (event.key === 'ArrowDown') {
        setCount(refCount.current - refStep.current);
        setCounts((prevCounts) => {
          return [...prevCounts, refCount.current - refStep.current]
        })
      } else {
        return;
      }
    }

    document.addEventListener('keydown', handleCalcByKeyDown);

    return () => {
      document.removeEventListener('keydown', handleCalcByKeyDown);
    }
  }, [])


  return (
    <Container>
      <span>Counter</span>
      <h1>Current Count: <span>{count}</span></h1>
      <Row>
        <Col>
          <Button onClick={handleIncrement}>Increment</Button>
        </Col>
        <Col>
          <Button onClick={handleDecrement}>Decrement</Button>
        </Col>
        <Col>
          <Button>Reset</Button>
        </Col>
      </Row>
      <label htmlFor='step-input'>Step Value:</label>
      <input id='step-input' type='number' min={1} step={1} value={step} onChange={handleStepChange} />
      <p>Changes Saved</p>
      <h2>Count History:</h2>
      <ul>
        {counts.map((count) => <li>{count}</li>)}
      </ul>
    </Container>
  )
}

export default App

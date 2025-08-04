import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button, Col, Container, ListGroup, Row } from 'react-bootstrap'

function App() {

  const [count, setCount] = useState<number>(() => {
    const countInStorage = localStorage.getItem('currentCount');
    if(countInStorage !== null){
      const currentCount = JSON.parse(countInStorage);
      return currentCount;
    } else {
      return 0;
    }
  });
  const [step, setStep] = useState<number>(1);
  const [counts, setCounts] = useState<number[]>(() => {
    const existingCounts = localStorage.getItem('countsHistory');
    if(existingCounts !== null){
      const existingCountsParsed = JSON.parse(existingCounts);
      return existingCountsParsed;
    } else {
      return [0];
    }
    
  });
  //was struggline with stale data in useEffect, stackoverflow suggested using useRef to get the current value
  const refCount = useRef<number>(count);
  const refStep = useRef<number>(step);
//using useEffect to always update reference(?) to current value when the count changes
  useEffect(() => {refCount.current = count}, [count])
  useEffect(() => {refStep.current = step}, [step])

  //saving to local storage
  useEffect(() => {
    localStorage.setItem('countsHistory', JSON.stringify(counts))
    localStorage.setItem('currentCount', JSON.stringify(count))
  }, [counts, count])

  //handler with functional update of count
  const handleIncrement = () => {
    setCount(prevCount => prevCount + step);
    setCounts((prevCounts) => {
      return [...prevCounts, count + step]
    })
  }

  //handler with functional update of count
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

  // used useRef because otherwise was getting stale data for both count and step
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

  const handleReset = () => {
    setCount(0);
    setCounts([0]);
    setStep(1);
    localStorage.clear();
  }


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
          <Button variant="danger" onClick={handleReset}>Reset</Button>
        </Col>
      </Row>
      <label htmlFor='step-input'>Step Value:</label>
      <input id='step-input' type='number' min={1} step={1} value={step} onChange={handleStepChange} />
      <p>Changes Saved</p>
      <h2>Count History:</h2>
      <ListGroup>
        {counts.map((count) => <ListGroup.Item>{count}</ListGroup.Item>)}
      </ListGroup>
    </Container>
  )
}

export default App

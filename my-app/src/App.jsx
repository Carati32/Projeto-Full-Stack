// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css'
import User from './components/user/user'
import Menu from './components/Menu/Menu'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>ITS ME MARIO</h1>
      <User/>
      <Menu/>

    </>
  )
}

export default App

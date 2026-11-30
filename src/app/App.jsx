import Router from "./routes"
import "./App.scss"
import Navbar from "../shared/components/Navbar"

const App = () => {


  return (
    <div>
      <Navbar></Navbar>
      <Router></Router>
 
    </div>
  )
}

export default App
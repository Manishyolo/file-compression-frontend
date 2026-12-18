import Router from "./routes"
import "./App.scss"
import Navbar from "../shared/components/Navbar"
import Footer from "../shared/components/Footer"

const App = () => {


  return (
    <div>
      <Navbar></Navbar>
      <Router></Router>
      <Footer></Footer>
 
    </div>
  )
}

export default App
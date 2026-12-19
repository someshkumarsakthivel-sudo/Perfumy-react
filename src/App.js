
import {Navbar} from "./components/Navbar"

import {Search} from "./components/Search"

import {Product} from "./components/Product"

import {About} from "./components/About"

import {Foot} from "./components/Foot"

function App(){
  
  return(
    <div>
    <Navbar></Navbar>
    <Search></Search>
    <Product></Product>
    <About></About>
    <Foot></Foot>
  </div>
  )
  
}

export default App
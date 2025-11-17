import { Route, Routes } from 'react-router'
import Header from './Components/Header/Header'
import Home from './Components/Home/Home'
import Addrecipe from './Components/Addrecipe/Addrecipe'
import EditRecipe from './Components/EditRecipe/EditRecipe.jsx'
import SignIn from './Components/SignIn/SignIn.jsx'
import SignUp from './Components/Siginup/Siginup.jsx'


function App() {

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route  path='/Addrecipe' element={<Addrecipe/>}/>
        <Route path='/editrecipe/:id' element={<EditRecipe/>}/>
        <Route path='SignIn' element={<SignIn/>} />
        <Route path='SignUp' element={<SignUp/>} />
      </Routes>
     
    </>
  )
}

export default App

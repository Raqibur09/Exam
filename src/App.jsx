import Home from "./Pages/Home"
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Product from "./Pages/Product"
import RootLayOut from "./components/RootLayOut"



let router = createBrowserRouter(createRoutesFromElements(
      <Route element={<RootLayOut/>}>
         <Route index element={<Home/>}></Route>
         <Route path="/product" element={<Product/>}></Route>
      </Route>
))

function App() {


  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App

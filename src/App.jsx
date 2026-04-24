
import { Provider } from 'react-redux'
import './App.css'
import { store } from './app/store'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductList from './pages/ProductList'
import ProductListForm from './pages/ProductListForm'

function App() {

  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<ProductList />}></Route>
            <Route path='/product/:id' element={<ProductListForm />}></Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  )
}

export default App

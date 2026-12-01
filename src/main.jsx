// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'


import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import shopReducer from './reducer/reducer'


import './index.css'
import App from './App.jsx'
import Account from './components/Account/Account.jsx'
import Cart from './components/Cart/Cart.jsx'
import Catalogue from './components/Catalogue/Catalogue.jsx'
import Checkout from './components/Checkout/Checkout.jsx'
import Home from './components/home/home.jsx'
import Product from './components/Product/Product.jsx'
import Shop from './components/shop/shop.jsx'


const store = configureStore({ reducer: shopReducer });

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <Home />,
        index: true
      },
      {
        path: "/shop",
        element: <Shop />,
        children: [
          {
            element: <Catalogue />,
            index: true
          },
          {
            path: "/cart",
            element: <Cart />,
          },
          {
            path: "/product",
            element: <Product />,
          },
          {
            path: "/checkout",
            element: <Checkout />,
          },
        ]
      },
      {
        path: "/account",
        element: <Account />
      }
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />,
  </Provider>
)

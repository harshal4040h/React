import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Contact from './Contact';
import About from './About';
import Body from './commn/Body';
import Resmenu from './commn/resmenu/Resmenu';
import Cart from './commn/resmenu/Cart';


const Grocery = lazy(()=> import("./Grocerys"))

const root = ReactDOM.createRoot(document.getElementById('root'));
let allroutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/resturant/:resId",
        element: <Resmenu />
      },
      {
        path:"/Grocery",
        element:<Suspense fallback={"Loding Please wait 🛜"}><Grocery/></Suspense>,
      },
      {
        path: "/cart",
        element: <Cart />
      }
    ]
  },

])
root.render(<RouterProvider router={allroutes} />);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals


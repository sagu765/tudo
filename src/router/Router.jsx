import { createBrowserRouter } from "react-router"
import Home from "../Pages/home/Home";
import About from "../Pages/about/about";
import Counter from "../Pages/counter/Counter";
import Layout from "../layout/Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [{
        path: "/",
        element: <Home />
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/counter",
        element: <Counter />
      }]
  }
])

export default router;
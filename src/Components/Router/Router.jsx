import { createBrowserRouter } from "react-router"

import Root from "../RootPage/Root"
import Error from "../ErrorPage/Error"
import Home from "../Pages/Home"
import About from "../Pages/About"
import bookDetails from "../bookDetails/BookDetails"
import ReadList from "../readList/ReadList"

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        path: '/',
        loader: () => fetch('/booksData.json'),
        Component: Home,
      },
      {
        path: '/About',
        Component: About,
      },
      {
        path: 'readList',
        loader: () => fetch('/booksData.json'),
        Component: ReadList,
      },
      {
        path: '/bookDetails/:id',
        loader: () => fetch('/booksData.json'),
        Component: bookDetails,
      },
    ],
  },
])
export { router }
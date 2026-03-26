import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import { HeroPage } from './pages/heropage'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { HomePage } from './pages/homepage'
import type { ToDo } from './models/todo-item'
import { NotFound } from './pages/404'
import { ItemDescription } from './pages/ItemsDescription'
import { Layout } from './layout/Layout'

const todos: ToDo[] = [
  {
    id: 0,
    text: '1',
    isDone: false
  },
  {
    id: 1,
    text: '2',
    isDone: true
  },
  {
    id: 2,
    text: '3',
    isDone: false
  },
  {
    id: 3,
    text: '4',
    isDone: true
  }
]

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        path: '/',
        element: <HomePage todos={todos} />
      },
      {
        path: '/todo',
        element: <HeroPage />,
      },
      {
        path: '/list/:id',
        element: <ItemDescription todos={todos} />
      },
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
], {
  basename: '/app'
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
    {/* <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<HomePage todos={todos} />}></Route>
        <Route path='/list/:id' element={<ItemDescription todos={todos} />}></Route>
        <Route path='/todo' element={<HeroPage />}></Route>
        <Route path='*' element={<NotFound />}></Route>
      </Routes>
    </BrowserRouter> */}
  </StrictMode>,
)

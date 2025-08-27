import { useState } from 'react'
import {
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Route
} from 'react-router-dom'

function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route index element={<h1>Hello world</h1>}/>
    )
  )

  return (
    <RouterProvider router={router}/>
  )
}

export default App

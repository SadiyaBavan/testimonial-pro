import React from 'react'
import { RouterProvider } from 'react-router-dom'
import routing from './router/Routing'

const App = () => {
  return (
    <div>
      <RouterProvider router={routing} ></RouterProvider>
    </div>
  )
}

export default App

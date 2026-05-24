import React, { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import AppRouter from './routes/AppRouter'
import { loadUserFromStorage } from './redux/slices/authSlice'

function App() {
  const dispatch = useDispatch()

  // Restore auth session on app mount
  useEffect(() => {
    dispatch(loadUserFromStorage())
  }, [dispatch])

  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  )
}

export default App

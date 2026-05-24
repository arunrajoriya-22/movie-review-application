import { useSelector, useDispatch } from 'react-redux'
import { logout, loginUser, registerUser } from '../redux/slices/authSlice'
import { useNavigate } from 'react-router-dom'

/**
 * Custom hook for authentication state and actions
 */
const useAuth = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, token, isAuthenticated, isLoading, error } = useSelector(
    (state) => state.auth
  )

  const login = async (credentials) => {
    const result = await dispatch(loginUser(credentials))
    if (loginUser.fulfilled.match(result)) {
      navigate('/home')
    }
    return result
  }

  const register = async (userData) => {
    const result = await dispatch(registerUser(userData))
    if (registerUser.fulfilled.match(result)) {
      navigate('/home')
    }
    return result
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout: handleLogout,
  }
}

export default useAuth

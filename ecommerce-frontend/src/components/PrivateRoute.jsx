import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { user } = useSelector((state) => state.auth)

  if (!user) {
    return <Navigate to="/login" />
  }

  if (adminOnly && user.role !== 'ADMIN') {
    return <Navigate to="/" />
  }

  return children
}

export default PrivateRoute
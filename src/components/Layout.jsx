import { useSignOut, useUserData } from '@nhost/react'
import { useNavigate } from 'react-router-dom'
import { resetApolloCache } from '../config/apollo'

export default function Layout({ children }) {
  const { signOut } = useSignOut()
  const user = useUserData()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    try {
      // Clear Apollo cache before signing out
      resetApolloCache()
      await signOut()
      navigate('/login')
    } catch (error) {
      console.error('Sign out error:', error)
      // If sign out fails, still redirect to login
      navigate('/login')
    }
  }

  return (
    <div className="min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="/chats">
            <div className="brand-icon me-3">
              <i className="bi bi-chat-dots-fill"></i>
            </div>
            <span>ChatBot Pro</span>
          </a>
          
          <div className="navbar-nav ms-auto">
            <div className="nav-item dropdown">
              <a 
                className="nav-link dropdown-toggle d-flex align-items-center text-white" 
                href="#" 
                role="button" 
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <div className="user-avatar me-2">
                  <i className="bi bi-person-circle"></i>
                </div>
                <span className="user-email">{user?.email}</span>
              </a>
              <ul className="dropdown-menu dropdown-menu-end user-dropdown">
                <li>
                  <button 
                    className="dropdown-item d-flex align-items-center" 
                    onClick={handleSignOut}
                    type="button"
                  >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
      <div className="container-fluid py-4">
        {children}
      </div>
    </div>
  )
}
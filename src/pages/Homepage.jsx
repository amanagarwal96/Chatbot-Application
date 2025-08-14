import { useAuthenticationStatus } from '@nhost/react'
import { Link, Navigate } from 'react-router-dom'

export default function Homepage() {
  const { isAuthenticated } = useAuthenticationStatus()

  if (isAuthenticated) {
    return <Navigate to="/chats" replace />
  }

  return (
    <div className="homepage-container">
      <div className="homepage-content">
        <div className="hero-section">
          <div className="hero-icon mb-4">
            <i className="bi bi-chat-heart-fill"></i>
          </div>
          <h1 className="hero-title mb-3">
            Welcome to <span className="gradient-text">ChatBot Pro</span>
          </h1>
          <p className="hero-subtitle mb-5">
            Experience the future of AI-powered conversations
          </p>
          
          <div className="hero-actions">
            <Link to="/login" className="btn btn-gradient-primary btn-lg me-3">
              <i className="bi bi-box-arrow-in-right me-2"></i>
              Sign In
            </Link>
            <Link to="/signup" className="btn btn-outline-secondary btn-lg">
              <i className="bi bi-person-plus me-2"></i>
              Sign Up 
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

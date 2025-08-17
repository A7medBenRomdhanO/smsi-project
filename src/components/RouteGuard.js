import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Spinner, Alert } from 'react-bootstrap';
import { AuthContext } from '../contexts/AuthContext';
import { authAPI } from '../services/api';
import Cookies from 'js-cookie';

const RouteGuard = ({ children, requireAuth = true }) => {
  const { isAuthenticated, currentUser, setIsAuthenticated, setCurrentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Immediate check for authentication status
  useEffect(() => {
    if (requireAuth && (!isAuthenticated || !currentUser)) {
      const authToken = Cookies.get('authToken');
      const refreshToken = Cookies.get('refreshToken');
      
      if (!authToken && !refreshToken) {
        // No tokens, redirect immediately
        navigate('/login', { 
          state: { from: location.pathname },
          replace: true 
        });
        return;
      }
    }
  }, [requireAuth, isAuthenticated, currentUser, navigate, location.pathname]);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Get tokens from cookies
        const authToken = Cookies.get('authToken');
        const refreshToken = Cookies.get('refreshToken');

        if (!authToken && !refreshToken) {
          if (requireAuth) {
            // No tokens, redirect to login immediately
            navigate('/login', { 
              state: { from: location.pathname },
              replace: true 
            });
            return;
          } else {
            // Public route, no auth required
            setIsLoading(false);
            return;
          }
        }

        if (authToken) {
          try {
            // Verify current token
            const result = await authAPI.verifyToken();
            if (result.success) {
              setCurrentUser(result.user);
              setIsAuthenticated(true);
              setIsLoading(false);
              return;
            }
          } catch (error) {
            console.log('Token verification failed:', error.message);
            // Token invalid, try refresh
          }
        }

        // Try to refresh token
        if (refreshToken) {
          try {
            const refreshResult = await authAPI.refreshToken(refreshToken);
            if (refreshResult.success) {
              // Token refreshed, verify again
              const verifyResult = await authAPI.verifyToken();
              if (verifyResult.success) {
                setCurrentUser(verifyResult.user);
                setIsAuthenticated(true);
                setIsLoading(false);
                return;
              }
            }
          } catch (refreshError) {
            console.log('Token refresh failed:', refreshError.message);
            // Refresh failed, clear tokens
            Cookies.remove('authToken');
            Cookies.remove('refreshToken');
          }
        }

        // All authentication attempts failed
        if (requireAuth) {
          // Clear invalid tokens
          Cookies.remove('authToken');
          Cookies.remove('refreshToken');
          
          // Redirect to login immediately
          navigate('/login', { 
            state: { from: location.pathname },
            replace: true 
          });
        } else {
          setIsLoading(false);
        }

      } catch (error) {
        console.error('RouteGuard error:', error);
        setError('Authentication check failed');
        
        if (requireAuth) {
          navigate('/login', { 
            state: { from: location.pathname },
            replace: true 
          });
        } else {
          setIsLoading(false);
        }
      }
    };

    checkAuth();
  }, [location.pathname, requireAuth, navigate, setIsAuthenticated, setCurrentUser]);

  // For protected routes, if not authenticated, don't render anything (will redirect)
  if (requireAuth && (!isAuthenticated || !currentUser)) {
    // Show loading while redirecting
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" size="lg" />
          <p className="mt-3 text-muted">Redirection vers la connexion...</p>
        </div>
      </div>
    );
  }

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" size="lg" />
          <p className="mt-3 text-muted">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  // Show error if authentication failed
  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <Alert variant="danger" className="text-center">
          <h4>Erreur d'authentification</h4>
          <p>{error}</p>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Réessayer
          </button>
        </Alert>
      </div>
    );
  }

  // Render protected content
  return children;
};

export default RouteGuard;

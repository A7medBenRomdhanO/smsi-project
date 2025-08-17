import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { authAPI } from '../services/api';

const PasswordReset = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [token, setToken] = useState('');
  const [isValidToken, setIsValidToken] = useState(false);
  const [isCheckingToken, setIsCheckingToken] = useState(true);

  useEffect(() => {
    const resetToken = searchParams.get('token');
    if (resetToken) {
      setToken(resetToken);
      validateResetToken(resetToken);
    } else {
      setIsCheckingToken(false);
      setError('Token de réinitialisation manquant');
    }
  }, [searchParams]);

  const validateResetToken = async (resetToken) => {
    try {
      setIsCheckingToken(true);
      // In a real app, you would validate the token with the backend
      // For simulation, we'll just check if it exists
      const tokenData = JSON.parse(atob(resetToken.split('.')[1]));
      if (tokenData.type === 'password-reset' && tokenData.exp > Date.now() / 1000) {
        setIsValidToken(true);
      } else {
        setError('Token de réinitialisation invalide ou expiré');
      }
    } catch (error) {
      setError('Token de réinitialisation invalide');
    } finally {
      setIsCheckingToken(false);
    }
  };

  const validateForm = () => {
    if (!formData.password || !formData.confirmPassword) {
      setError('Tous les champs sont requis');
      return false;
    }

    if (formData.password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return false;
    }

    // Password strength validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      setError('Le mot de passe doit contenir au moins une minuscule, une majuscule, un chiffre et un caractère spécial');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!validateForm()) {
        return;
      }

      const result = await authAPI.resetPassword(token, formData.password);
      
      if (result.success) {
        setSuccess('Mot de passe mis à jour avec succès ! Redirection vers la connexion...');
        setTimeout(() => {
          navigate('/login', { replace: true });
        }, 2000);
      }
    } catch (error) {
      setError(error.message || 'Erreur lors de la réinitialisation du mot de passe');
    } finally {
      setIsLoading(false);
    }
  };

  if (isCheckingToken) {
    return (
      <div className="auth-container">
        <div className="text-center">
          <Spinner animation="border" variant="primary" size="lg" />
          <p className="mt-3">Vérification du token...</p>
        </div>
      </div>
    );
  }

  if (!isValidToken) {
    return (
      <div className="auth-container">
        <Card className="auth-card">
          <div className="auth-header">
            <FaLock size={48} className="mb-3" />
            <h2 className="fw-bold mb-0">Token Invalide</h2>
            <p className="mb-0 opacity-90">Le lien de réinitialisation est invalide</p>
          </div>
          <div className="p-4 text-center">
            <Alert variant="danger">
              {error}
            </Alert>
            <Button 
              variant="primary" 
              onClick={() => navigate('/forgot-password')}
            >
              Demander un nouveau lien
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <Card className="auth-card">
        <div className="auth-header">
          <FaLock size={48} className="mb-3" />
          <h2 className="fw-bold mb-0">Réinitialiser le Mot de Passe</h2>
          <p className="mb-0 opacity-90">Choisissez un nouveau mot de passe sécurisé</p>
        </div>
        <div className="p-4">
          {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
          {success && <Alert variant="success" className="mb-4">{success}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Label>Nouveau mot de passe</Form.Label>
              <div className="position-relative">
                <Form.Control
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimum 8 caractères"
                  required
                  minLength={8}
                />
                <Button
                  type="button"
                  variant="link"
                  className="position-absolute end-0 top-50 translate-middle-y"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </Button>
              </div>
              <Form.Text className="text-muted">
                Le mot de passe doit contenir au moins 8 caractères, une minuscule, une majuscule, un chiffre et un caractère spécial.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Confirmer le nouveau mot de passe</Form.Label>
              <div className="position-relative">
                <Form.Control
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="Confirmez votre nouveau mot de passe"
                  required
                />
                <Button
                  type="button"
                  variant="link"
                  className="position-absolute end-0 top-50 translate-middle-y"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </Button>
              </div>
            </Form.Group>

            <Button 
              variant="primary" 
              type="submit" 
              className="w-100 mb-3"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Mise à jour en cours...
                </>
              ) : (
                'Mettre à jour le mot de passe'
              )}
            </Button>

            <div className="text-center">
              <Button 
                variant="link" 
                onClick={() => navigate('/login')}
                className="text-decoration-none"
              >
                Retour à la connexion
              </Button>
            </div>
          </Form>
        </div>
      </Card>
    </div>
  );
};

export default PasswordReset;


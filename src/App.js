import React, { useState, useContext, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Container, Navbar, Nav, Card, Button, Row, Col, Form, ProgressBar, Alert, Spinner } from 'react-bootstrap';
import { FaShieldAlt, FaHandshake, FaGavel, FaChartBar, FaUserLock, FaEye, FaEyeSlash, FaLock, FaUser, FaSignOutAlt, FaHome, FaClipboardList, FaRoute } from 'react-icons/fa';
import { authAPI } from './services/api';
import RouteGuard from './components/RouteGuard';
import PasswordReset from './components/PasswordReset';
import RoadmapPage from './components/RoadmapPage';
import DashboardPage from './components/DashboardPage';
import { AuthContext, AuthProvider } from './contexts/AuthContext';
import Cookies from 'js-cookie';
import 'bootstrap/dist/css/bootstrap.min.css';

// Modern CSS with improved design system
const customStyles = `
  :root {
    --primary-blue: #2563eb;
    --primary-blue-dark: #1d4ed8;
    --secondary-blue: #3b82f6;
    --accent-blue: #60a5fa;
    --light-blue: #eff6ff;
    --white: #ffffff;
    --gray-50: #f9fafb;
    --gray-100: #f3f4f6;
    --gray-200: #e5e7eb;
    --gray-300: #d1d5db;
    --gray-400: #9ca3af;
    --gray-500: #6b7280;
    --gray-600: #4b5563;
    --gray-700: #374151;
    --gray-800: #1f2937;
    --gray-900: #111827;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
    --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
    --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
    --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  }

  body {
    background: linear-gradient(135deg, var(--light-blue) 0%, var(--white) 100%);
    color: var(--gray-700);
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    min-height: 100vh;
  }

  .navbar {
    background: rgba(255, 255, 255, 0.95) !important;
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--gray-200);
    box-shadow: var(--shadow-sm);
    transition: all 0.3s ease;
  }

  .btn {
    font-weight: 600;
    border-radius: 12px;
    padding: 12px 24px;
    transition: all 0.3s ease;
    border: none;
  }

  .btn-primary {
    background: linear-gradient(135deg, var(--primary-blue) 0%, var(--secondary-blue) 100%);
    box-shadow: var(--shadow-md);
    color: white;
  }

  .card {
    border: none;
    border-radius: 20px;
    background: var(--white);
    box-shadow: var(--shadow-lg);
    transition: all 0.3s ease;
  }

  .auth-container {
    min-height: 100vh;
    background: linear-gradient(135deg, var(--light-blue) 0%, var(--white) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .auth-card {
    width: 100%;
    max-width: 450px;
    border-radius: 24px;
    box-shadow: var(--shadow-xl);
    overflow: hidden;
  }

  .auth-header {
    background: linear-gradient(135deg, var(--primary-blue) 0%, var(--secondary-blue) 100%);
    color: white;
    padding: 2rem;
    text-align: center;
  }

  .hero-section {
    background: linear-gradient(135deg, var(--primary-blue) 0%, var(--secondary-blue) 100%);
    color: white;
    padding: 4rem 0;
    margin-bottom: 4rem;
    border-radius: 0 0 40px 40px;
  }

  .text-gradient {
    background: linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-blue) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

// Inject custom CSS
const styleSheet = document.createElement("style");
styleSheet.innerText = customStyles;
document.head.appendChild(styleSheet);



// Modern Navigation Component - Hidden on auth pages
const Navigation = () => {
  const { logout, currentUser } = useContext(AuthContext);
  const location = useLocation();
  
  // Hide navbar on auth pages
  if (['/login', '/signup', '/forgot-password', '/reset-password'].includes(location.pathname)) {
    return null;
  }

  return (
    <Navbar bg="white" variant="light" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/home" className="d-flex align-items-center">
          <FaShieldAlt className="me-2" />
          SMSI ISO 27001 Guide
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/home" className="d-flex align-items-center">
              <FaHome className="me-1" />
              Accueil
            </Nav.Link>
            <Nav.Link as={Link} to="/questionnaire" className="d-flex align-items-center">
              <FaClipboardList className="me-1" />
              Questionnaire
            </Nav.Link>
            <Nav.Link as={Link} to="/roadmap" className="d-flex align-items-center">
              <FaRoute className="me-1" />
              Roadmap
            </Nav.Link>
            <Nav.Link as={Link} to="/dashboard" className="d-flex align-items-center">
              <FaChartBar className="me-1" />
              Tableau de Bord
            </Nav.Link>
            {currentUser && (
              <Nav.Link className="d-flex align-items-center text-muted">
                <small>Connecté en tant que {currentUser.email}</small>
              </Nav.Link>
            )}
            <Nav.Link onClick={logout} className="d-flex align-items-center text-danger">
              <FaSignOutAlt className="me-1" />
              Déconnexion
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

// Modern Home Page
const HomePage = () => (
  <div>
    <div className="hero-section">
      <Container className="text-center">
        <h1 className="display-4 fw-bold mb-4">
          Simplifiez Votre SMSI ISO 27001
        </h1>
        <p className="lead mb-4 opacity-90">
          Notre plateforme vous guide de l'évaluation à la certification, étape par étape.
        </p>
        <div className="d-flex gap-3 justify-content-center">
          <Button as={Link} to="/questionnaire" size="lg" variant="light" className="px-5 py-3">
            Commencer l'Évaluation Gratuite
          </Button>
          <Button as={Link} to="/dashboard" size="lg" variant="primary" className="px-5 py-3">
            <FaChartBar className="me-2" />
            Voir le Tableau de Bord
          </Button>
        </div>
      </Container>
    </div>

    <Container>
      <Row className="g-4 mb-5">
        <Col md={4}>
          <Card className="h-100 text-center p-4">
            <FaShieldAlt size={50} className="text-primary mb-3" />
            <h4 className="fw-bold">Réduction des Risques</h4>
            <p className="text-muted">
              Protégez vos données et réduisez les incidents de 40% grâce à une gestion proactive.
            </p>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center p-4">
            <FaHandshake size={50} className="text-primary mb-3" />
            <h4 className="fw-bold">Confiance Client Accrue</h4>
            <p className="text-muted">
              Gagnez en crédibilité et en opportunités d'affaires avec une certification reconnue.
            </p>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center p-4">
            <FaGavel size={50} className="text-primary mb-3" />
            <h4 className="fw-bold">Conformité Légale</h4>
            <p className="text-muted">
              Respectez le RGPD et les autres réglementations pour éviter les sanctions coûteuses.
            </p>
          </Card>
        </Col>
      </Row>
    </Container>
  </div>
);

// Modern Login Page with JWT authentication
const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Get return URL from location state or default to /home
  const from = location.state?.from || '/home';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (!formData.email || !formData.password) {
        setError('Tous les champs sont requis');
        return;
      }

      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        navigate(from, { replace: true });
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <Card className="auth-card">
        <div className="auth-header">
          <FaUserLock size={48} className="mb-3" />
          <h2 className="fw-bold mb-0">Connexion</h2>
          <p className="mb-0 opacity-90">Accédez à votre espace personnel</p>
        </div>
        <div className="p-4">
          {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="votre@email.com"
                required
                autoComplete="email"
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Mot de passe</Form.Label>
              <div className="position-relative">
                <Form.Control
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Votre mot de passe"
                  required
                  autoComplete="current-password"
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
                  Connexion...
                </>
              ) : (
                'Se connecter'
              )}
            </Button>
            <div className="text-center">
              <Link to="/forgot-password" className="text-decoration-none text-primary">
                Mot de passe oublié ?
              </Link>
            </div>
            <hr className="my-4" />
            <div className="text-center">
              <span className="text-muted">Pas encore de compte ? </span>
              <Link to="/signup" className="text-decoration-none text-primary fw-bold">
                Créer un compte
              </Link>
            </div>
          </Form>
        </div>
      </Card>
    </div>
  );
};

// Modern Signup Page with JWT authentication
const SignupPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
    name: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { register, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || '/home';

  const validateForm = () => {
    if (!formData.email || !formData.password || !formData.confirmPassword || !formData.name) {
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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Format d\'email invalide');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (!validateForm()) {
        return;
      }

      const result = await register(formData);
      
      if (result.success) {
        // Auto-login after registration
        const loginResult = await login(formData.email, formData.password);
        if (loginResult.success) {
          navigate(from, { replace: true });
        } else {
          setError('Compte créé mais connexion échouée. Veuillez vous connecter.');
        }
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <Card className="auth-card">
        <div className="auth-header">
          <FaUser size={48} className="mb-3" />
          <h2 className="fw-bold mb-0">Inscription</h2>
          <p className="mb-0 opacity-90">Créez votre compte personnel</p>
        </div>
        <div className="p-4">
          {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Label>Nom complet</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="Votre nom complet"
                required
                autoComplete="name"
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="votre@email.com"
                required
                autoComplete="email"
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Mot de passe</Form.Label>
              <div className="position-relative">
                <Form.Control
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimum 8 caractères"
                  required
                  autoComplete="new-password"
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
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Confirmer le mot de passe</Form.Label>
              <Form.Control
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Confirmez votre mot de passe"
                required
                autoComplete="new-password"
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Rôle</Form.Label>
              <Form.Select
                name="role"
                value={formData.role}
                onChange={e => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="user">Utilisateur</option>
                <option value="web-developer">Développeur Web</option>
                <option value="admin">Administrateur</option>
              </Form.Select>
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
                  Création du compte...
                </>
              ) : (
                'Créer le compte'
              )}
            </Button>
            <div className="text-center">
              <span className="text-muted">Déjà un compte ? </span>
              <Link to="/login" className="text-decoration-none text-primary fw-bold">
                Se connecter
              </Link>
            </div>
          </Form>
        </div>
      </Card>
    </div>
  );
};

// Forgot Password Page with JWT
const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      if (!email) {
        setError('Veuillez saisir votre email');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError('Format d\'email invalide');
        return;
      }

      const result = await authAPI.forgotPassword(email);
      
      if (result.success) {
        setMessage(result.message);
        setError('');
        setTimeout(() => navigate('/login'), 3000);
      } else {
        setError(result.message);
        setMessage('');
      }
    } catch (error) {
      setError(error.message || 'Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <Card className="auth-card">
        <div className="auth-header">
          <FaLock size={48} className="mb-3" />
          <h2 className="fw-bold mb-0">Mot de Passe Oublié</h2>
          <p className="mb-0 opacity-90">Réinitialisez votre mot de passe</p>
        </div>
        <div className="p-4">
          {message && <Alert variant="success" className="mb-4">{message}</Alert>}
          {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="votre@email.com"
                required
                autoComplete="email"
              />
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
                  Envoi en cours...
                </>
              ) : (
                'Envoyer le Lien de Réinitialisation'
              )}
            </Button>
            <div className="text-center">
              <Link to="/login" className="text-decoration-none text-primary">
                Retour à la connexion
              </Link>
            </div>
          </Form>
        </div>
      </Card>
    </div>
  );
};

// Questionnaire Page
const QuestionnairePage = () => {
  const [responses, setResponses] = useState({});
  const [score, setScore] = useState(null);
  const [maturityLevel, setMaturityLevel] = useState('');
  const [majorNonConformities, setMajorNonConformities] = useState([]);
  const [categoryScores, setCategoryScores] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const questions = [
    // P : Planification (Plan) - Clauses ISO 27001:2022 (4, 5, 6)
    {
      id: 'P1', 
      text: "Avez-vous une documentation qui identifie et analyse les enjeux internes et externes pertinents pour le SMSI ?", 
      category: 'Plan', 
      clause: '4.1 - Contexte de l\'organisation',
      weight: 3,
      critical: true
    },
    {
      id: 'P2', 
      text: "Le périmètre de votre SMSI est-il clairement défini, documenté et approuvé par la direction ?", 
      category: 'Plan', 
      clause: '4.3 - Périmètre',
      weight: 3,
      critical: true
    },
    {
      id: 'P3', 
      text: "Avez-vous une compréhension claire des principaux scénarios de risques liés aux activités de l'entreprise ?", 
      category: 'Plan', 
      clause: '4.1 - Contexte de l\'organisation',
      weight: 2,
      critical: false
    },
    {
      id: 'P4', 
      text: "La direction a-t-elle formellement exprimé son engagement en matière de sécurité de l'information ?", 
      category: 'Plan', 
      clause: '5.1 - Leadership et engagement',
      weight: 3,
      critical: true
    },
    {
      id: 'P5', 
      text: "Existe-t-il une politique de sécurité documentée, approuvée, communiquée et régulièrement révisée ?", 
      category: 'Plan', 
      clause: '5.2 - Politique',
      weight: 3,
      critical: true
    },
    {
      id: 'P6', 
      text: "Les rôles, responsabilités et autorités en matière de sécurité sont-ils clairement définis ?", 
      category: 'Plan', 
      clause: '5.3 - Rôles et responsabilités',
      weight: 2,
      critical: false
    },
    {
      id: 'P7', 
      text: "Avez-vous une méthodologie d'appréciation des risques documentée ?", 
      category: 'Plan', 
      clause: '6.1.1 - Actions pour traiter les risques',
      weight: 3,
      critical: true
    },
    {
      id: 'P8', 
      text: "Avez-vous réalisé une évaluation des risques sur les actifs d'information et processus clés ?", 
      category: 'Plan', 
      clause: '6.1.2 - Évaluation des risques',
      weight: 3,
      critical: true
    },
    {
      id: 'P9', 
      text: "Un plan de traitement des risques détaillant les mesures choisies est-il en place ?", 
      category: 'Plan', 
      clause: '6.1.3 - Traitement des risques',
      weight: 3,
      critical: true
    },
    {
      id: 'P10', 
      text: "Avez-vous une Déclaration d'Applicabilité (SoA) justifiant l'inclusion/exclusion des contrôles ?", 
      category: 'Plan', 
      clause: '6.1.3 - Traitement des risques',
      weight: 2,
      critical: false
    },
    {
      id: 'P11', 
      text: "Des objectifs de sécurité spécifiques, mesurables et temporels ont-ils été définis ?", 
      category: 'Plan', 
      clause: '6.2 - Objectifs de sécurité',
      weight: 2,
      critical: false
    },

    // D : Mise en œuvre (Do) - Clauses ISO 27001:2022 (7, 8) & Annexe A
    {
      id: 'D1', 
      text: "Les ressources nécessaires au SMSI sont-elles disponibles et les compétences requises présentes ?", 
      category: 'Do', 
      clause: '7.1 - Ressources',
      weight: 2,
      critical: false
    },
    {
      id: 'D2', 
      text: "Des programmes de sensibilisation à la sécurité sont-ils mis en œuvre pour tout le personnel ?", 
      category: 'Do', 
      clause: '7.2 - Compétences',
      weight: 2,
      critical: false
    },
    {
      id: 'D3', 
      text: "La documentation du SMSI est-elle contrôlée et disponible ?", 
      category: 'Do', 
      clause: '7.5 - Information documentée',
      weight: 2,
      critical: false
    },
    {
      id: 'D4', 
      text: "Avez-vous une procédure documentée de gestion des incidents de sécurité ?", 
      category: 'Do', 
      clause: '8.16 - Gestion des incidents',
      weight: 2,
      critical: false
    },
    {
      id: 'D5', 
      text: "Des plans de sauvegarde et de continuité d'activité sont-ils en place et testés ?", 
      category: 'Do', 
      clause: '8.13 - Protection des informations',
      weight: 2,
      critical: false
    },
    {
      id: 'D6', 
      text: "L'authentification multi-facteurs (MFA) est-elle mise en œuvre pour les accès sensibles ?", 
      category: 'Do', 
      clause: '8.5 - Contrôles d\'accès',
      weight: 2,
      critical: false
    },
    {
      id: 'D7', 
      text: "Des politiques de chiffrement sont-elles définies et appliquées pour les données sensibles ?", 
      category: 'Do', 
      clause: '8.24 - Contrôles contre le code malveillant',
      weight: 2,
      critical: false
    },
    {
      id: 'D8', 
      text: "Les exigences de sécurité sont-elles intégrées dans les contrats avec les fournisseurs ?", 
      category: 'Do', 
      clause: '8.15 - Relations avec les fournisseurs',
      weight: 2,
      critical: false
    },
    {
      id: 'D9', 
      text: "Existe-t-il des contrôles d'accès physique pour les zones sensibles ?", 
      category: 'Do', 
      clause: '8.11 - Contrôles physiques et environnementaux',
      weight: 2,
      critical: false
    },

    // C : Vérification (Check) - Clause ISO 27001:2022 (9)
    {
      id: 'C1', 
      text: "Avez-vous défini des indicateurs pour mesurer l'efficacité du SMSI ?", 
      category: 'Check', 
      clause: '9.1 - Surveillance, mesure, analyse et évaluation',
      weight: 2,
      critical: false
    },
    {
      id: 'C2', 
      text: "Des évaluations de l'efficacité des contrôles sont-elles réalisées régulièrement ?", 
      category: 'Check', 
      clause: '9.1 - Surveillance, mesure, analyse et évaluation',
      weight: 2,
      critical: false
    },
    {
      id: 'C3', 
      text: "Avez-vous un programme d'audits internes planifié et réalisé par des auditeurs compétents ?", 
      category: 'Check', 
      clause: '9.2 - Audit interne',
      weight: 3,
      critical: true
    },
    {
      id: 'C4', 
      text: "Les résultats des audits internes sont-ils documentés et présentés à la direction ?", 
      category: 'Check', 
      clause: '9.2 - Audit interne',
      weight: 2,
      critical: false
    },
    {
      id: 'C5', 
      text: "Des revues de direction formelles sont-elles menées pour évaluer le SMSI ?", 
      category: 'Check', 
      clause: '9.3 - Revues de direction',
      weight: 3,
      critical: true
    },
    {
      id: 'C6', 
      text: "Les revues de direction couvrent-elles tous les points requis par la norme ?", 
      category: 'Check', 
      clause: '9.3 - Revues de direction',
      weight: 2,
      critical: false
    },

    // A : Amélioration (Act) - Clause ISO 27001:2022 (10)
    {
      id: 'A1', 
      text: "Existe-t-il un processus documenté pour identifier les non-conformités et mettre en œuvre des actions correctives ?", 
      category: 'Act', 
      clause: '10.1 - Non-conformités et actions correctives',
      weight: 3,
      critical: true
    },
    {
      id: 'A2', 
      text: "L'efficacité des actions correctives est-elle vérifiée et documentée ?", 
      category: 'Act', 
      clause: '10.1 - Non-conformités et actions correctives',
      weight: 2,
      critical: false
    },
    {
      id: 'A3', 
      text: "Le SMSI est-il régulièrement mis à jour et amélioré en fonction des retours d'expérience ?", 
      category: 'Act', 
      clause: '10.2 - Amélioration continue',
      weight: 2,
      critical: false
    }
  ];

  const calculateScore = () => {
    const totalWeight = questions.reduce((sum, q) => sum + q.weight, 0);
    let totalScore = 0;
    let categoryScoresTemp = { Plan: 0, Do: 0, Check: 0, Act: 0 };
    let categoryWeights = { Plan: 0, Do: 0, Check: 0, Act: 0 };
    const nonConformities = [];

    questions.forEach(q => {
      const response = responses[q.id];
      if (response) {
        let questionScore = 0;
        if (response === 'Oui') questionScore = q.weight;
        else if (response === 'Partiellement') questionScore = q.weight * 0.5;
        
        totalScore += questionScore;
        categoryScoresTemp[q.category] += questionScore;
        categoryWeights[q.category] += q.weight;

        // Check for major non-conformities
        if (q.critical && response === 'Non') {
          nonConformities.push({
            question: q.text,
            clause: q.clause,
            impact: 'Non-conformité majeure - Bloque la certification'
          });
        }
      }
    });

    // Calculate percentage scores
    const overallScore = (totalScore / totalWeight) * 100;
    const categoryPercentages = {};
    Object.keys(categoryScoresTemp).forEach(cat => {
      categoryPercentages[cat] = categoryWeights[cat] > 0 ? 
        (categoryScoresTemp[cat] / categoryWeights[cat]) * 100 : 0;
    });

    return {
      overallScore: Math.round(overallScore * 10) / 10,
      categoryScores: categoryPercentages,
      nonConformities
    };
  };

  const getMaturityLevel = (score) => {
    if (score >= 90) return { level: 'Excellence', color: 'success', description: 'SMSI mature et robuste' };
    if (score >= 75) return { level: 'Avancé', color: 'info', description: 'SMSI bien structuré' };
    if (score >= 60) return { level: 'Intermédiaire', color: 'warning', description: 'SMSI en développement' };
    if (score >= 40) return { level: 'Basique', color: 'secondary', description: 'SMSI en phase initiale' };
    return { level: 'Critique', color: 'danger', description: 'SMSI nécessite une attention immédiate' };
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const results = calculateScore();
    setScore(results.overallScore);
    setCategoryScores(results.categoryScores);
    setMajorNonConformities(results.nonConformities);
    setMaturityLevel(getMaturityLevel(results.overallScore));
    setIsSubmitting(false);
  };

  React.useEffect(() => {
    if (score !== null) {
      setTimeout(() => navigate('/roadmap'), 5000);
    }
  }, [score, navigate]);

  return (
    <Container className="mt-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-gradient mb-3">Questionnaire d'Évaluation ISO 27001:2022</h2>
        <p className="text-muted lead">
          Évaluez la maturité de votre SMSI selon les clauses de la norme ISO 27001:2022
        </p>
      </div>

      <Row className="g-4 mb-5">
        {questions.map(q => (
          <Col lg={6} key={q.id}>
            <Card className="h-100">
              <Card.Body className="p-4">
                <div className="d-flex align-items-start mb-3">
                  <span className={`badge me-3 px-3 py-2 ${
                    q.category === 'Plan' ? 'bg-primary' : 
                    q.category === 'Do' ? 'bg-success' : 
                    q.category === 'Check' ? 'bg-warning' : 'bg-info'
                  }`}>
                    {q.category}
                  </span>
                  <span className="text-muted fw-bold">{q.id}</span>
                  {q.critical && (
                    <span className="badge bg-danger ms-2 px-2 py-1">
                      Critique
                    </span>
                  )}
                </div>
                <h6 className="fw-bold mb-2">{q.text}</h6>
                <small className="text-muted d-block mb-3">{q.clause}</small>
                <Form.Select 
                  onChange={e => setResponses({ ...responses, [q.id]: e.target.value })} 
                  defaultValue=""
                >
                  <option value="" disabled>Choisissez...</option>
                  <option value="Oui">Oui</option>
                  <option value="Non">Non</option>
                  <option value="Partiellement">Partiellement</option>
                </Form.Select>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="text-center mt-5">
        <Button 
          onClick={handleSubmit} 
          variant="primary" 
          size="lg"
          disabled={isSubmitting || Object.keys(responses).length === 0}
          className="px-5 py-3"
        >
          {isSubmitting ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              Analyse en cours...
            </>
          ) : (
            'Soumettre l\'Évaluation'
          )}
        </Button>
      </div>

      {score !== null && (
        <div className="mt-5 p-5 rounded-3" style={{ backgroundColor: '#ffffff' }}>
          <div className="text-center mb-5">
            <h3 className="fw-bold mb-4">
              Niveau de Maturité : <span className={`text-${maturityLevel.color}`}>{maturityLevel.level}</span>
            </h3>
            <h2 className="fw-bold text-gradient mb-3">{score}%</h2>
            <ProgressBar 
              now={score} 
              label={`${score}%`} 
              className="mb-4"
              style={{ height: '25px' }}
              variant={maturityLevel.color}
            />
            <p className="text-muted mb-4">
              <FaChartBar className="me-2" />
              {maturityLevel.description}
            </p>
          </div>

          {/* Category Scores */}
          <Row className="g-4 mb-5">
            {Object.entries(categoryScores).map(([category, catScore]) => (
              <Col md={3} key={category}>
                <Card className="text-center">
                  <Card.Body>
                    <h5 className="fw-bold mb-2">{category}</h5>
                    <h3 className={`text-${getMaturityLevel(catScore).color}`}>
                      {Math.round(catScore)}%
                    </h3>
                    <ProgressBar 
                      now={catScore} 
                      variant={getMaturityLevel(catScore).color}
                      style={{ height: '15px' }}
                    />
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Major Non-Conformities */}
          {majorNonConformities.length > 0 && (
            <div className="mb-5">
              <h4 className="fw-bold text-danger mb-3">
                ⚠️ Non-Conformités Majeures Identifiées
              </h4>
              <Alert variant="danger">
                <p className="mb-3">
                  <strong>Attention :</strong> Ces non-conformités majeures bloquent la certification ISO 27001.
                  Elles doivent être traitées en priorité.
                </p>
                <ul className="mb-0">
                  {majorNonConformities.map((nc, index) => (
                    <li key={index}>
                      <strong>{nc.clause}:</strong> {nc.question}
                      <br />
                      <small className="text-danger">{nc.impact}</small>
                    </li>
                  ))}
                </ul>
              </Alert>
            </div>
          )}

          <div className="text-center">
            <Button as={Link} to="/roadmap" variant="primary" size="lg" className="px-5">
              Voir Votre Roadmap Personnalisée
            </Button>
          </div>
        </div>
      )}
    </Container>
  );
};

// RoadmapPage component is now imported from ./components/RoadmapPage

// Main App Component
const App = () => {
  const { isAuthenticated, currentUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  // Additional security layer - check authentication on every route change
  useEffect(() => {
    const protectedRoutes = ['/home', '/questionnaire', '/roadmap', '/dashboard'];
    const isProtectedRoute = protectedRoutes.includes(location.pathname);
    
    if (isProtectedRoute) {
      const authToken = Cookies.get('authToken');
      const refreshToken = Cookies.get('refreshToken');
      
      if (!authToken && !refreshToken) {
        // No tokens, redirect to login immediately
        navigate('/login', { 
          state: { from: location.pathname },
          replace: true 
        });
        return;
      }
      
      if (!isAuthenticated || !currentUser) {
        // Not authenticated, redirect to login
        navigate('/login', { 
          state: { from: location.pathname },
          replace: true 
        });
        return;
      }
    }
  }, [location.pathname, isAuthenticated, currentUser, navigate]);

  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<PasswordReset />} />
        <Route path="/home" element={
          <RouteGuard>
            <HomePage />
          </RouteGuard>
        } />
        <Route path="/questionnaire" element={
          <RouteGuard>
            <QuestionnairePage />
          </RouteGuard>
        } />
        <Route path="/roadmap" element={
          <RouteGuard>
            <RoadmapPage />
          </RouteGuard>
        } />
        <Route path="/dashboard" element={
          <RouteGuard>
            <DashboardPage />
          </RouteGuard>
        } />
      </Routes>
    </>
  );
};

// Wrapped App with AuthProvider
const WrappedApp = () => (
  <Router>
    <AuthProvider>
      <App />
    </AuthProvider>
  </Router>
);

export default WrappedApp;

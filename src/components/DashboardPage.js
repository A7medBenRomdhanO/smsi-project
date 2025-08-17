import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ProgressBar } from 'react-bootstrap';
import { FaChartLine, FaCheckCircle, FaExclamationTriangle, FaShieldAlt, FaFilePdf, FaArrowUp, FaArrowDown, FaClipboardList, FaRoute } from 'react-icons/fa';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

const DashboardPage = () => {
  const [complianceScore, setComplianceScore] = useState(65);
  const [roadmapCompletion, setRoadmapCompletion] = useState(42);
  const [nonConformities, setNonConformities] = useState({
    open: 5,
    closed: 12
  });
  const [risks, setRisks] = useState({
    high: 3,
    medium: 10,
    low: 7
  });
  const [progressData, setProgressData] = useState([
    { month: 'Jan', score: 45 },
    { month: 'Fév', score: 52 },
    { month: 'Mar', score: 58 },
    { month: 'Avr', score: 61 },
    { month: 'Mai', score: 65 },
    { month: 'Juin', score: 65 }
  ]);

  // Get compliance score color based on percentage
  const getComplianceColor = (score) => {
    if (score >= 80) return '#10b981'; // Green
    if (score >= 60) return '#f59e0b'; // Orange
    return '#ef4444'; // Red
  };

  // Get compliance label based on percentage
  const getComplianceLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Bon';
    if (score >= 40) return 'Moyen';
    return 'Faible';
  };

  // Calculate progress trend
  const getProgressTrend = () => {
    const recent = progressData.slice(-2);
    if (recent.length < 2) return { direction: 'neutral', value: 0 };
    
    const change = recent[1].score - recent[0].score;
    return {
      direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
      value: Math.abs(change)
    };
  };

  const trend = getProgressTrend();

  // Chart configurations
  const progressChartData = {
    labels: progressData.map(d => d.month),
    datasets: [
      {
        label: 'Score de Conformité (%)',
        data: progressData.map(d => d.score),
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#2563eb',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
      }
    ]
  };

  const nonConformityChartData = {
    labels: ['Non-Conformités Ouvertes', 'Non-Conformités Fermées'],
    datasets: [
      {
        data: [nonConformities.open, nonConformities.closed],
        backgroundColor: ['#ef4444', '#10b981'],
        borderColor: ['#dc2626', '#059669'],
        borderWidth: 2,
        hoverBackgroundColor: ['#dc2626', '#059669'],
      }
    ]
  };

  const riskChartData = {
    labels: ['Risques Élevés', 'Risques Moyens', 'Risques Faibles'],
    datasets: [
      {
        label: 'Nombre de Risques',
        data: [risks.high, risks.medium, risks.low],
        backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
        borderColor: ['#dc2626', '#d97706', '#059669'],
        borderWidth: 1,
        borderRadius: 8,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '600'
          }
        }
      }
    }
  };

  const progressChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      }
    }
  };

  const riskChartOptions = {
    ...chartOptions,
    indexAxis: 'y',
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  return (
    <Container fluid className="py-4">
      {/* Header Section */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="h2 mb-2 fw-bold text-dark">
                <FaChartLine className="me-3 text-primary" />
                Tableau de Bord SMSI
              </h1>
              <p className="text-muted mb-0">
                Suivez votre progression vers la certification ISO 27001
              </p>
            </div>
            <Button variant="primary" size="lg" className="px-4">
              <FaFilePdf className="me-2" />
              Générer un Rapport PDF
            </Button>
          </div>
        </Col>
      </Row>

      {/* Main Metrics Row */}
      <Row className="g-4 mb-4">
        {/* Overall Compliance Score */}
        <Col lg={6} xl={3}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="text-center p-4">
              <div className="position-relative mb-3">
                <div 
                  className="d-flex align-items-center justify-content-center mx-auto"
                  style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: `conic-gradient(${getComplianceColor(complianceScore)} ${complianceScore * 3.6}deg, #f3f4f6 0deg)`
                  }}
                >
                  <div 
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '50%',
                      backgroundColor: 'white'
                    }}
                  >
                    <div>
                      <div className="h3 fw-bold mb-0" style={{ color: getComplianceColor(complianceScore) }}>
                        {complianceScore}%
                      </div>
                      <small className="text-muted">{getComplianceLabel(complianceScore)}</small>
                    </div>
                  </div>
                </div>
              </div>
              <h5 className="fw-bold mb-2">Score de Conformité Global</h5>
              <p className="text-muted small mb-0">
                Basé sur votre questionnaire d'évaluation
              </p>
            </Card.Body>
          </Card>
        </Col>

        {/* Roadmap Completion */}
        <Col lg={6} xl={3}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <FaCheckCircle size={24} className="text-success me-3" />
                <div>
                  <h6 className="fw-bold mb-1">Progression Roadmap</h6>
                  <div className="h3 fw-bold text-success mb-0">{roadmapCompletion}%</div>
                </div>
              </div>
              <ProgressBar 
                now={roadmapCompletion} 
                variant="success" 
                className="mb-2"
                style={{ height: '8px', borderRadius: '4px' }}
              />
              <small className="text-muted">
                {roadmapCompletion}% des tâches complétées
              </small>
            </Card.Body>
          </Card>
        </Col>

        {/* Non-Conformities */}
        <Col lg={6} xl={3}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <FaExclamationTriangle size={24} className="text-warning me-3" />
                <div>
                  <h6 className="fw-bold mb-1">Non-Conformités</h6>
                  <div className="h3 fw-bold text-warning mb-0">
                    {nonConformities.open + nonConformities.closed}
                  </div>
                </div>
              </div>
              <div className="d-flex justify-content-between small">
                <span className="text-danger">
                  {nonConformities.open} Ouvertes
                </span>
                <span className="text-success">
                  {nonConformities.closed} Fermées
                </span>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Risk Status */}
        <Col lg={6} xl={3}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <FaShieldAlt size={24} className="text-primary me-3" />
                <div>
                  <h6 className="fw-bold mb-1">Risques Actifs</h6>
                  <div className="h3 fw-bold text-primary mb-0">
                    {risks.high + risks.medium + risks.low}
                  </div>
                </div>
              </div>
              <div className="d-flex justify-content-between small">
                <span className="text-danger">{risks.high} Élevés</span>
                <span className="text-warning">{risks.medium} Moyens</span>
                <span className="text-success">{risks.low} Faibles</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts Row */}
      <Row className="g-4 mb-4">
        {/* Progress Over Time */}
        <Col lg={8}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Header className="bg-transparent border-0 pb-0">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="fw-bold mb-0">Évolution du Score de Conformité</h5>
                <div className="d-flex align-items-center">
                  {trend.direction === 'up' && (
                    <span className="text-success me-2">
                      <FaArrowUp /> +{trend.value}%
                    </span>
                  )}
                  {trend.direction === 'down' && (
                    <span className="text-danger me-2">
                      <FaArrowDown /> -{trend.value}%
                    </span>
                  )}
                  <small className="text-muted">6 derniers mois</small>
                </div>
              </div>
            </Card.Header>
            <Card.Body>
              <div style={{ height: '300px' }}>
                <Line data={progressChartData} options={progressChartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Non-Conformity Status */}
        <Col lg={4}>
          <Card className="h-100 border-0 shadow-sm">
            <Card.Header className="bg-transparent border-0">
              <h5 className="fw-bold mb-0">Statut des Non-Conformités</h5>
            </Card.Header>
            <Card.Body className="d-flex align-items-center justify-content-center">
              <div style={{ width: '200px', height: '200px' }}>
                <Doughnut data={nonConformityChartData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Risk Management Chart */}
      <Row className="g-4">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-transparent border-0">
              <h5 className="fw-bold mb-0">Répartition des Risques par Niveau de Criticité</h5>
            </Card.Header>
            <Card.Body>
              <div style={{ height: '250px' }}>
                <Bar data={riskChartData} options={riskChartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row className="g-4 mt-4">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4">
              <h5 className="fw-bold mb-3">Actions Rapides</h5>
              <div className="d-flex flex-wrap gap-3">
                <Button variant="outline-primary" size="lg">
                  <FaClipboardList className="me-2" />
                  Compléter le Questionnaire
                </Button>
                <Button variant="outline-success" size="lg">
                  <FaRoute className="me-2" />
                  Voir la Roadmap
                </Button>
                <Button variant="outline-warning" size="lg">
                  <FaExclamationTriangle className="me-2" />
                  Gérer les Non-Conformités
                </Button>
                <Button variant="outline-info" size="lg">
                  <FaShieldAlt className="me-2" />
                  Évaluer les Risques
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;

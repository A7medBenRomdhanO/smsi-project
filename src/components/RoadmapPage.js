import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Container, Button, Form, Accordion, ProgressBar, Badge } from 'react-bootstrap';
import { 
  FaShieldAlt, 
  FaCheckCircle, 
  FaExclamationTriangle, 
  FaInfoCircle, 
  FaArrowRight,
  FaPlay,
  FaCheck,
  FaClock,
  FaFileAlt,
  FaUsers,
  FaChartLine,
  FaCog,
  FaEye,
  FaHandshake,
  FaRoute,
  FaLock,
  FaNetworkWired,
  FaBuilding
} from 'react-icons/fa';

const RoadmapPage = () => {
  const [checkedSteps, setCheckedSteps] = useState({});
  const [activePhase, setActivePhase] = useState('Plan');
  const [planProgress, setPlanProgress] = useState(0);
  const [doProgress, setDoProgress] = useState(0);
  const [checkProgress, setCheckProgress] = useState(0);
  const [actProgress, setActProgress] = useState(0);

  const planSectionRef = useRef(null);
  const doSectionRef = useRef(null);
  const checkSectionRef = useRef(null);
  const actSectionRef = useRef(null);

  // Define step arrays at component level for progress calculations
  const planSteps = useMemo(() => ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9'], []);
  const doSteps = useMemo(() => ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6'], []);
  const checkSteps = useMemo(() => ['3.1', '3.2', '3.3'], []);
  const actSteps = useMemo(() => ['4.1', '4.2'], []);

  // Load saved progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('roadmap-checks');
    if (saved) {
      setCheckedSteps(JSON.parse(saved));
    }
  }, []);

  // Calculate plan progress
  useEffect(() => {
    const completedSteps = planSteps.filter(stepId => {
      // Check if any sub-step of this main step is completed
      return Object.keys(checkedSteps).some(key => 
        key.startsWith(stepId) && checkedSteps[key]
      );
    }).length;
    setPlanProgress((completedSteps / planSteps.length) * 100);
  }, [checkedSteps, planSteps]);

  // Calculate do progress
  useEffect(() => {
    const completedSteps = doSteps.filter(stepId => {
      // Check if any sub-step of this main step is completed
      return Object.keys(checkedSteps).some(key => 
        key.startsWith(stepId) && checkedSteps[key]
      );
    }).length;
    setDoProgress((completedSteps / doSteps.length) * 100);
  }, [checkedSteps, doSteps]);

  // Calculate check progress
  useEffect(() => {
    const completedSteps = checkSteps.filter(stepId => {
      // Check if any sub-step of this main step is completed
      return Object.keys(checkedSteps).some(key => 
        key.startsWith(stepId) && checkedSteps[key]
      );
    }).length;
    setCheckProgress((completedSteps / checkSteps.length) * 100);
  }, [checkedSteps, checkSteps]);

  // Calculate act progress
  useEffect(() => {
    const completedSteps = actSteps.filter(stepId => {
      // Check if any sub-step of this main step is completed
      return Object.keys(checkedSteps).some(key => 
        key.startsWith(stepId) && checkedSteps[key]
      );
    }).length;
    setActProgress((completedSteps / actSteps.length) * 100);
  }, [checkedSteps, actSteps]);

  const handleCheckboxChange = (stepId, subStepId) => {
    const newCheckedSteps = { ...checkedSteps };
    const key = `${stepId}-${subStepId}`;
    newCheckedSteps[key] = !newCheckedSteps[key];
    setCheckedSteps(newCheckedSteps);
    localStorage.setItem('roadmap-checks', JSON.stringify(newCheckedSteps));
  };



  const scrollToPlanSection = () => {
    if (planSectionRef.current) {
      planSectionRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const scrollToDoSection = () => {
    if (doSectionRef.current) {
      doSectionRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const scrollToCheckSection = () => {
    if (checkSectionRef.current) {
      checkSectionRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const scrollToActSection = () => {
    if (actSectionRef.current) {
      actSectionRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handlePhaseClick = (phase) => {
    setActivePhase(phase);
    if (phase === 'Plan') {
      scrollToPlanSection();
    } else if (phase === 'Do') {
      scrollToDoSection();
    } else if (phase === 'Check') {
      scrollToCheckSection();
    } else if (phase === 'Act') {
      scrollToActSection();
    }
  };

  // PDCA Circle Component - Improved Design
  const PDCACircle = () => {
    const phases = [
      { 
        id: 'Plan', 
        title: 'Plan', 
        subtitle: 'Définir & Établir',
        description: 'Planification et établissement du SMSI',
        color: '#2563eb',
        icon: FaShieldAlt
      },
      { 
        id: 'Do', 
        title: 'Do', 
        subtitle: 'Implémenter & Opérer',
        description: 'Mise en œuvre et opération des contrôles',
        color: '#10b981',
        icon: FaPlay
      },
      { 
        id: 'Check', 
        title: 'Check', 
        subtitle: 'Surveiller & Évaluer',
        description: 'Surveillance et évaluation continue',
        color: '#f59e0b',
        icon: FaEye
      },
      { 
        id: 'Act', 
        title: 'Act', 
        subtitle: 'Améliorer & Maintenir',
        description: 'Amélioration continue du SMSI',
        color: '#8b5cf6',
        icon: FaCog
      }
    ];

    return (
      <div className="text-center mb-5">
        <h2 className="fw-bold text-gradient mb-4">Cycle PDCA ISO 27001:2022</h2>
        
        {/* Improved PDCA Layout - Grid-based instead of overlapping circles */}
        <div className="row justify-content-center mb-4">
          {phases.map((phase, index) => {
            const IconComponent = phase.icon;
            const isActive = activePhase === phase.id;
            
            return (
              <div key={phase.id} className="col-lg-3 col-md-6 mb-3">
                <div
                  className={`pdca-phase-card h-100 p-4 rounded-3 cursor-pointer ${
                    isActive ? 'active' : ''
                  }`}
                  style={{
                    backgroundColor: isActive ? phase.color : '#ffffff',
                    border: `3px solid ${phase.color}`,
                    transition: 'all 0.3s ease',
                    transform: isActive ? 'scale(1.02)' : 'scale(1)',
                    boxShadow: isActive 
                      ? `0 8px 25px ${phase.color}40` 
                      : '0 4px 12px rgba(0,0,0,0.1)',
                    cursor: 'pointer',
                    minHeight: '200px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                  onClick={() => handlePhaseClick(phase.id)}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.target.style.transform = 'scale(1.02)';
                      e.target.style.boxShadow = `0 6px 20px ${phase.color}30`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.target.style.transform = 'scale(1)';
                      e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                    }
                  }}
                >
                  <div className="text-center">
                    <div 
                      className="mb-3 d-flex justify-content-center"
                      style={{
                        width: '60px',
                        height: '60px',
                        backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : `${phase.color}20`,
                        borderRadius: '50%',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <IconComponent 
                        size={28} 
                        color={isActive ? '#ffffff' : phase.color}
                      />
                    </div>
                    
                    <h4 
                      className="fw-bold mb-2"
                      style={{ 
                        color: isActive ? '#ffffff' : phase.color,
                        fontSize: '24px'
                      }}
                    >
                      {phase.title}
                    </h4>
                    
                    <p 
                      className="mb-2 fw-semibold"
                      style={{ 
                        color: isActive ? '#ffffff' : phase.color,
                        fontSize: '14px',
                        opacity: 0.9
                      }}
                    >
                      {phase.subtitle}
                    </p>
                    
                    <p 
                      className="small mb-0"
                      style={{ 
                        color: isActive ? '#ffffff' : '#6c757d',
                        fontSize: '12px',
                        opacity: isActive ? 0.8 : 0.7
                      }}
                    >
                      {phase.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Phase Description */}
        <div className="mt-4">
          <p className="lead text-muted">
            Cliquez sur une phase pour explorer les détails de l'implémentation
          </p>
        </div>
      </div>
    );
  };

  // Plan Phase Content
  const PlanPhaseContent = () => {
    const planStepsData = [
      {
        id: '1.1',
        title: 'Initiation de la mise en œuvre du SMSI',
        subtitle: 'Lancement formel du projet SMSI',
        icon: FaPlay,
        color: '#2563eb',
        critical: true,
        processus: [
          'Définir les objectifs du projet SMSI',
          'Nommer le chef de projet SMSI',
          'Établir le comité de pilotage',
          'Définir le budget et les ressources',
          'Établir le planning prévisionnel',
          'Rédiger la charte de projet'
        ],
        livrables: [
          'Document de lancement du projet',
          'Nomination du chef de projet',
          'Charte de projet approuvée',
          'Planning prévisionnel',
          'Budget alloué'
        ],
        tips: [
          'Le Document de lancement du projet est obligatoire pour l\'auditeur',
          'La nomination du chef de projet doit être formelle et documentée'
        ]
      },
      {
        id: '1.2',
        title: 'Compréhension de l\'organisation et de son contexte',
        subtitle: 'Analyse de l\'environnement interne et externe',
        icon: FaEye,
        color: '#10b981',
        critical: true,
        processus: [
          'Analyser les enjeux internes (PESTEL)',
          'Analyser les enjeux externes (PESTEL)',
          'Identifier les parties intéressées',
          'Analyser les exigences des parties intéressées',
          'Documenter le contexte organisationnel',
          'Réaliser l\'analyse SWOT'
        ],
        livrables: [
          'Analyse PESTEL documentée',
          'Registre des parties intéressées',
          'Analyse SWOT',
          'Document de contexte organisationnel'
        ],
        tips: [
          'L\'analyse PESTEL est essentielle pour déterminer les enjeux externes',
          'Un auditeur vérifiera comment ces facteurs ont été pris en compte dans votre analyse des risques'
        ]
      },
      {
        id: '1.3',
        title: 'Périmètre du SMSI',
        subtitle: 'Délimitation claire du SMSI',
        icon: FaRoute,
        color: '#f59e0b',
        critical: true,
        processus: [
          'Identifier les processus métier critiques',
          'Définir les limites organisationnelles',
          'Définir les limites technologiques',
          'Définir les limites géographiques',
          'Documenter les exclusions justifiées',
          'Obtenir l\'approbation de la direction'
        ],
        livrables: [
          'Déclaration du périmètre',
          'Cartographie des processus',
          'Justification des exclusions',
          'Approbation formelle de la direction'
        ],
        tips: [
          'Votre périmètre est la frontière de votre SMSI',
          'Il doit être à la fois réaliste et bien défendu'
        ]
      },
      {
        id: '1.4',
        title: 'Leadership et approbation du projet',
        subtitle: 'Leadership et engagement formel',
        icon: FaHandshake,
        color: '#8b5cf6',
        critical: true,
        processus: [
          'Obtenir l\'engagement de la direction générale',
          'Rédiger la politique de sécurité',
          'Communiquer la politique à tous les employés',
          'Définir les rôles et responsabilités',
          'Attribuer les autorités nécessaires',
          'Établir le comité de sécurité'
        ],
        livrables: [
          'Rapport de faisabilité',
          'Plan de projet',
          'Approbation formelle de la direction',
          'Politique de sécurité',
          'Organigramme des responsabilités'
        ],
        tips: [
          'L\'approbation formelle de la direction est le livrable principal',
          'Attention au "leadership de papier" où la direction ne soutient pas vraiment le projet'
        ]
      },
      {
        id: '1.5',
        title: 'Structure organisationnelle',
        subtitle: 'Organisation et responsabilités',
        icon: FaUsers,
        color: '#ef4444',
        critical: false,
        processus: [
          'Définir l\'organigramme SMSI',
          'Établir la matrice RACI',
          'Définir les rôles de sécurité',
          'Former les responsables SMSI',
          'Établir les canaux de communication',
          'Définir les procédures de reporting'
        ],
        livrables: [
          'Organigramme SMSI',
          'Matrice RACI',
          'Descriptions de postes',
          'Procédures de communication'
        ],
        tips: [
          'La matrice RACI est votre outil pour clarifier "qui fait quoi"',
          'Elle évite la confusion lors de la gestion des incidents'
        ]
      },
      {
        id: '1.6',
        title: 'Analyse du système existant',
        subtitle: 'Évaluation de l\'existant',
        icon: FaChartLine,
        color: '#06b6d4',
        critical: false,
        processus: [
          'Inventorier les contrôles existants',
          'Évaluer l\'efficacité des contrôles',
          'Identifier les lacunes (Gap Analysis)',
          'Analyser la conformité réglementaire',
          'Évaluer la maturité de la sécurité',
          'Documenter les bonnes pratiques'
        ],
        livrables: [
          'Inventaire des contrôles existants',
          'Analyse des écarts (Gap Analysis)',
          'Évaluation de la maturité',
          'Rapport d\'analyse de l\'existant'
        ],
        tips: [
          'L\'Analyse des écarts (Gap Analysis) est le livrable principal',
          'L\'objectif est d\'identifier les lacunes entre votre situation actuelle et les exigences de l\'ISO 27001'
        ]
      },
      {
        id: '1.7',
        title: 'Politique de sécurité',
        subtitle: 'Cadre politique du SMSI',
        icon: FaFileAlt,
        color: '#84cc16',
        critical: true,
        processus: [
          'Rédiger la politique de sécurité principale (PSSI)',
          'Développer les politiques spécifiques',
          'Faire approuver par la direction',
          'Communiquer à tous les employés',
          'Former le personnel aux politiques',
          'Mettre en place le contrôle documentaire'
        ],
        livrables: [
          'Politique de sécurité des systèmes d\'information (PSSI)',
          'Politiques spécifiques (mots de passe, accès, etc.)',
          'Procédures de communication',
          'Registre des politiques'
        ],
        tips: [
          'La PSSI principale doit être signée par la direction générale',
          'Distinguer la PSSI principale des politiques spécifiques (ex: politique de mots de passe)'
        ]
      },
      {
        id: '1.8',
        title: 'Gestion des risques',
        subtitle: 'Évaluation et traitement des risques',
        icon: FaShieldAlt,
        color: '#f97316',
        critical: true,
        processus: [
          'Établir le contexte de gestion des risques',
          'Identifier les actifs d\'information critiques',
          'Identifier les menaces et vulnérabilités',
          'Analyser et évaluer les risques',
          'Définir les critères d\'acceptation',
          'Élaborer le plan de traitement des risques',
          'Documenter la matrice de risques',
          'Maintenir le registre des risques'
        ],
        livrables: [
          'Méthodologie de gestion des risques',
          'Inventaire des actifs d\'information',
          'Matrice de risques',
          'Registre des risques',
          'Plan de traitement des risques'
        ],
        tips: [
          'MEHARI fournit les scénarios de risques nécessaires',
          'Structurez en 4 étapes: 1. Contexte > 2. Identification > 3. Analyse > 4. Traitement'
        ]
      },
      {
        id: '1.9',
        title: 'Déclaration d\'applicabilité',
        subtitle: 'Contrôles et justifications',
        icon: FaCheck,
        color: '#6366f1',
        critical: true,
        processus: [
          'Analyser les contrôles de l\'Annexe A',
          'Justifier l\'inclusion des contrôles',
          'Justifier l\'exclusion des contrôles',
          'Lier aux plans de traitement des risques',
          'Faire approuver par la direction',
          'Maintenir à jour la SoA'
        ],
        livrables: [
          'Déclaration d\'Applicabilité (SoA)',
          'Justifications d\'inclusion/exclusion',
          'Plan de traitement des risques',
          'Approbation de la direction'
        ],
        tips: [
          'La SoA est un document obligatoire pour la certification',
          'C\'est la liste des contrôles de l\'Annexe A avec justifications d\'inclusion/exclusion'
        ]
      }
    ];

    return (
      <div ref={planSectionRef}>
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h3 className="fw-bold text-primary mb-0">
            <FaShieldAlt className="me-2" />
            Phase Plan - Planification du SMSI
          </h3>
          <Badge bg="primary" className="fs-6 px-3 py-2">
            Progression: {Math.round(planProgress)}%
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <ProgressBar 
            now={planProgress} 
            variant="primary" 
            className="mb-2"
            style={{ height: '12px', borderRadius: '6px' }}
          />
          <small className="text-muted">
            {Math.round(planProgress)}% complété - {planSteps.filter(stepId => 
              Object.keys(checkedSteps).some(key => key.startsWith(stepId) && checkedSteps[key])
            ).length} sur 9 étapes
          </small>
        </div>

        {/* Plan Steps */}
        <Accordion className="mb-4" defaultActiveKey={planStepsData.map(s => s.id)}>
          {planStepsData.map((step) => (
            <Accordion.Item eventKey={step.id} key={step.id} className="mb-3">
              <Accordion.Header>
                <div className="d-flex align-items-center w-100">
                  <div 
                    className="me-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: step.color,
                      borderRadius: '50%',
                      color: 'white'
                    }}
                  >
                    <step.icon size={20} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-bold">{step.title}</div>
                    <small className="text-muted">{step.subtitle}</small>
                  </div>
                  <div className="ms-3">
                    {step.critical && (
                      <Badge bg="danger" className="me-2">
                        Critique
                      </Badge>
                    )}
                    <Badge bg="light" text="dark" className="border">
                      {step.id}
                    </Badge>
                  </div>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                <div className="row">
                  <div className="col-md-8">
                    {/* Processus Guidé */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-success mb-3">
                        <FaCheck className="me-2" />
                        Processus Guidé
                      </h6>
                      <div className="row">
                        {step.processus.map((process, idx) => (
                          <div key={idx} className="col-12 mb-2">
                            <Form.Check
                              type="checkbox"
                              label={process}
                              checked={!!checkedSteps[`${step.id}-${idx}`]}
                              onChange={(e) => handleCheckboxChange(step.id, idx, e)}
                              className="fw-normal"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Livrables */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-info mb-3">
                        <FaFileAlt className="me-2" />
                        Livrables
                      </h6>
                      <div className="d-flex flex-wrap gap-2">
                        {step.livrables.map((livrable, idx) => (
                          <Badge 
                            key={idx} 
                            bg="light" 
                            text="dark" 
                            className="border px-3 py-2"
                          >
                            {livrable}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="col-md-4">
                    {/* Conseils et Astuces */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-warning mb-3">
                        <FaInfoCircle className="me-2" />
                        Conseils & Astuces
                      </h6>
                      <div className="bg-light p-3 rounded">
                        {step.tips.map((tip, idx) => (
                          <div key={idx} className="mb-2">
                            <small className="text-muted">
                              <FaExclamationTriangle className="me-1 text-warning" />
                              {tip}
                            </small>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Statut de l'étape */}
                    <div className="text-center">
                      <div className="bg-light p-3 rounded">
                        <h6 className="fw-bold mb-2">Statut</h6>
                        {Object.keys(checkedSteps).some(k => k.startsWith(step.id) && checkedSteps[k]) ? (
                          <div className="text-success">
                            <FaCheckCircle size={24} />
                            <div className="small mt-1">En cours</div>
                          </div>
                        ) : (
                          <div className="text-muted">
                            <FaClock size={24} />
                            <div className="small mt-1">À faire</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>

        {/* Call to Action */}
        <div className="text-center p-4 bg-light rounded">
          <h5 className="fw-bold mb-3">Phase Plan Terminée ?</h5>
          <p className="text-muted mb-4">
            Félicitations ! Vous avez terminé la phase de planification. 
            Vous pouvez maintenant passer à la phase de mise en œuvre.
          </p>
          <Button 
            variant="success" 
            size="lg" 
            className="px-5 py-3"
            onClick={() => handlePhaseClick('Do')}
          >
            <FaArrowRight className="me-2" />
            Passer à la phase Do
          </Button>
        </div>
      </div>
    );
  };

  // Do Phase Content
  const DoPhaseContent = () => {
    const doStepsData = [
      {
        id: '2.1',
        title: 'Gestion des informations documentées',
        subtitle: 'Création et contrôle des documents SMSI',
        icon: FaFileAlt,
        color: '#10b981',
        critical: true,
        objectif: 'Créer, mettre à jour, contrôler et conserver les documents et enregistrements nécessaires au SMSI.',
        processus: [
          'Créer les documents du SMSI',
          'Mettre en place le contrôle des versions',
          'Établir les procédures d\'approbation',
          'Assurer la diffusion des documents',
          'Maintenir les enregistrements',
          'Contrôler l\'accessibilité des documents'
        ],
        livrables: [
          'Procédures opérationnelles',
          'Registre des documents',
          'Système de contrôle documentaire',
          'Enregistrements du SMSI',
          'Preuves de conformité'
        ],
        tips: [
          'La documentation est la preuve de la conformité',
          'Assurez-vous que les documents sont contrôlés et accessibles'
        ]
      },
      {
        id: '2.2',
        title: 'Sélection et conception des mesures',
        subtitle: 'Choix et définition des contrôles',
        icon: FaShieldAlt,
        color: '#f59e0b',
        critical: true,
        objectif: 'Choisir et définir les contrôles de sécurité basés sur le plan de traitement des risques et la Déclaration d\'Applicabilité.',
        processus: [
          'Analyser les risques identifiés',
          'Sélectionner les contrôles appropriés',
          'Concevoir les mesures de sécurité',
          'Lier aux plans de traitement des risques',
          'Documenter les justifications',
          'Valider avec les parties prenantes'
        ],
        livrables: [
          'Plan de traitement des risques',
          'Contrôles sélectionnés',
          'Justifications des mesures',
          'Documentation des contrôles',
          'Validation des parties prenantes'
        ],
        tips: [
          'Chaque mesure doit avoir un objectif clair',
          'Liez directement aux risques identifiés'
        ]
      },
      {
        id: '2.3',
        title: 'Mise en œuvre des mesures',
        subtitle: 'Implémentation des contrôles',
        icon: FaShieldAlt,
        color: '#ef4444',
        critical: true,
        objectif: 'Implémenter effectivement les contrôles de sécurité et des processus définis pour réduire les risques.',
        processus: [
          'Implémenter les contrôles organisationnels',
          'Mettre en place les contrôles liés aux personnes',
          'Déployer les contrôles physiques',
          'Configurer les contrôles technologiques',
          'Documenter les procédures de contrôle',
          'Former les utilisateurs aux nouveaux contrôles'
        ],
        livrables: [
          'Contrôles organisationnels opérationnels',
          'Contrôles liés aux personnes déployés',
          'Contrôles physiques en place',
          'Contrôles technologiques configurés',
          'Procédures de contrôle documentées',
          'Formation des utilisateurs'
        ],
        tips: [
          'Ne vous contentez pas de cocher des cases',
          'Démontrez que les contrôles sont opérationnels et efficaces'
        ]
      },
      {
        id: '2.4',
        title: 'Communication',
        subtitle: 'Processus de communication SMSI',
        icon: FaUsers,
        color: '#8b5cf6',
        critical: true,
        objectif: 'Établir et maintenir les processus de communication interne et externe relatifs au SMSI.',
        processus: [
          'Définir les canaux de communication',
          'Établir les procédures de communication',
          'Former le personnel aux communications',
          'Mettre en place les outils de communication',
          'Définir les responsabilités de communication',
          'Tester les processus de communication'
        ],
        livrables: [
          'Plan de communication',
          'Procédures de communication',
          'Canaux de communication établis',
          'Formation à la communication',
          'Outils de communication',
          'Tests de communication'
        ],
        tips: [
          'Établissez des canaux de communication clairs',
          'La communication doit être bidirectionnelle'
        ]
      },
      {
        id: '2.5',
        title: 'Compétence et sensibilisation',
        subtitle: 'Formation et culture de sécurité',
        icon: FaUsers,
        color: '#06b6d4',
        critical: true,
        objectif: 'Identifier les besoins en compétences, formation et sensibilisation du personnel à la sécurité de l\'information.',
        processus: [
          'Identifier les besoins en compétences',
          'Développer les programmes de formation',
          'Former le personnel aux politiques de sécurité',
          'Organiser des sessions de sensibilisation',
          'Évaluer l\'efficacité des formations',
          'Maintenir les compétences à jour'
        ],
        livrables: [
          'Plan de formation',
          'Programmes de formation',
          'Matériel de sensibilisation',
          'Registre des formations',
          'Évaluations de compétences',
          'Plan de maintien des compétences'
        ],
        tips: [
          'Le facteur humain est souvent le maillon faible',
          'Investissez dans la formation et la sensibilisation continue'
        ]
      },
      {
        id: '2.6',
        title: 'Gestion des opérations de sécurité',
        subtitle: 'Opérations quotidiennes de sécurité',
        icon: FaCog,
        color: '#84cc16',
        critical: true,
        objectif: 'Planifier, mettre en œuvre et contrôler les processus nécessaires pour atteindre les objectifs de sécurité de l\'information.',
        processus: [
          'Planifier les opérations de sécurité',
          'Mettre en œuvre les processus opérationnels',
          'Contrôler les activités de sécurité',
          'Gérer les changements de sécurité',
          'Maintenir les contrôles opérationnels',
          'Surveiller les performances de sécurité'
        ],
        livrables: [
          'Plan d\'opérations de sécurité',
          'Processus opérationnels',
          'Contrôles opérationnels',
          'Procédures de gestion des changements',
          'Rapports de performance',
          'Enregistrements opérationnels'
        ],
        tips: [
          'Intégrez la sécurité dans les opérations quotidiennes',
          'La sécurité est une activité continue, pas un projet ponctuel'
        ]
      }
    ];

    return (
      <div ref={doSectionRef}>
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h3 className="fw-bold text-success mb-0">
            <FaPlay className="me-2" />
            DO : Mettre en œuvre et Opérer
          </h3>
          <Badge bg="success" className="fs-6 px-3 py-2">
            Progression: {Math.round(doProgress)}%
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <ProgressBar 
            now={doProgress} 
            variant="success" 
            className="mb-2"
            style={{ height: '12px', borderRadius: '6px' }}
          />
          <small className="text-muted">
            {Math.round(doProgress)}% complété - {doSteps.filter(stepId => 
              Object.keys(checkedSteps).some(key => key.startsWith(stepId) && checkedSteps[key])
            ).length} sur 6 étapes
          </small>
        </div>

        {/* Do Steps */}
        <Accordion className="mb-4" defaultActiveKey={doStepsData.map(s => s.id)}>
          {doStepsData.map((step) => (
            <Accordion.Item eventKey={step.id} key={step.id} className="mb-3">
              <Accordion.Header>
                <div className="d-flex align-items-center w-100">
                  <div 
                    className="me-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: step.color,
                      borderRadius: '50%',
                      color: 'white'
                    }}
                  >
                    <step.icon size={20} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-bold">{step.title}</div>
                    <small className="text-muted">{step.subtitle}</small>
                  </div>
                  <div className="ms-3">
                    {step.critical && (
                      <Badge bg="danger" className="me-2">
                        Critique
                      </Badge>
                    )}
                    <Badge bg="light" text="dark" className="border">
                      {step.id}
                    </Badge>
                  </div>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                <div className="row">
                  <div className="col-md-8">
                    {/* Objectif */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3">
                        <FaInfoCircle className="me-2" />
                        Objectif
                      </h6>
                      <p className="text-muted">
                        <strong>Objectif :</strong> {step.objectif}
                      </p>
                    </div>

                    {/* Processus Guidé */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-success mb-3">
                        <FaCheck className="me-2" />
                        Processus Guidé
                      </h6>
                      <ul className="list-unstyled">
                        {step.processus.map((process, idx) => (
                          <li key={idx} className="mb-2">
                            <Form.Check
                              type="checkbox"
                              label={process}
                              checked={!!checkedSteps[`${step.id}-${idx}`]}
                              onChange={() => handleCheckboxChange(step.id, idx)}
                              className="fw-normal"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Livrables */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-info mb-3">
                        <FaFileAlt className="me-2" />
                        Livrables
                      </h6>
                      <p className="text-muted">
                        <strong>Livrables :</strong> {step.livrables.join(', ')}
                      </p>
                    </div>

                    {/* Special content for step 2.3 */}
                    {step.id === '2.3' && (
                      <div className="mb-4">
                        <h6 className="fw-bold text-warning mb-3">
                          <FaShieldAlt className="me-2" />
                          Contrôles de l'Annexe A - Vue d'ensemble
                        </h6>
                        <div className="special-content-box">
                          <div className="row">
                            <div className="col-md-6 mb-3">
                              <div className="control-category p-3 rounded">
                                <h6 className="fw-bold text-primary">
                                  <FaBuilding className="me-2" />
                                  Mesures organisationnelles (37 contrôles)
                                </h6>
                                <p className="small text-muted">
                                  Politiques, procédures et structures organisationnelles. 
                                  Exemples : A.5.3 (Séparation des tâches), A.5.7 (Menaces dans les chaînes d'approvisionnement)
                                </p>
                              </div>
                            </div>
                            <div className="col-md-6 mb-3">
                              <div className="control-category p-3 rounded">
                                <h6 className="fw-bold text-success">
                                  <FaUsers className="me-2" />
                                  Mesures liées aux personnes (8 contrôles)
                                </h6>
                                <p className="small text-muted">
                                  Formation, sensibilisation et gestion des ressources humaines. 
                                  Exemples : A.6.3 (Sensibilisation), A.6.4 (Procédures disciplinaires)
                                </p>
                              </div>
                            </div>
                            <div className="col-md-6 mb-3">
                              <div className="control-category p-3 rounded">
                                <h6 className="fw-bold text-warning">
                                  <FaLock className="me-2" />
                                  Mesures physiques (14 contrôles)
                                </h6>
                                <p className="small text-muted">
                                  Sécurité physique des locaux et équipements. 
                                  Exemples : A.7.2 (Contrôle d'accès physique), A.7.4 (Sécurité dans les zones de livraison)
                                </p>
                              </div>
                            </div>
                            <div className="col-md-6 mb-3">
                              <div className="control-category p-3 rounded">
                                <h6 className="fw-bold text-info">
                                  <FaNetworkWired className="me-2" />
                                  Mesures technologiques (34 contrôles)
                                </h6>
                                <p className="small text-muted">
                                  Contrôles techniques et technologiques. 
                                  Exemples : A.8.5 (Authentification sécurisée), A.8.8 (Gestion des privilèges)
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="mt-3 p-3 bg-warning bg-opacity-10 rounded">
                            <h6 className="fw-bold text-warning mb-2">
                              <FaExclamationTriangle className="me-2" />
                              Documents de référence essentiels
                            </h6>
                            <p className="small mb-2">
                              <strong>Déclaration d'Applicabilité (SoA) :</strong> Document central qui liste tous les contrôles avec justifications d'inclusion/exclusion.
                            </p>
                            <p className="small mb-3">
                              <strong>Registre des risques :</strong> Pilote la sélection et l'implémentation des contrôles en fonction des risques identifiés.
                            </p>
                            <Button 
                              variant="outline-warning" 
                              size="sm"
                              onClick={() => alert('Page Documentation & Outils - Liste complète des 93 contrôles avec descriptions détaillées')}
                            >
                              <FaFileAlt className="me-2" />
                              Accéder à la Documentation & Outils
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="col-md-4">
                    {/* Conseils et Astuces */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-warning mb-3">
                        <FaInfoCircle className="me-2" />
                        Conseils & Astuces
                      </h6>
                      <div className="bg-light p-3 rounded">
                        {step.tips.map((tip, idx) => (
                          <div key={idx} className="mb-2">
                            <small className="text-muted">
                              <FaExclamationTriangle className="me-1 text-warning" />
                              {tip}
                            </small>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Statut de l'étape */}
                    <div className="text-center">
                      <div className="bg-light p-3 rounded">
                        <h6 className="fw-bold mb-2">Statut</h6>
                        {Object.keys(checkedSteps).some(k => k.startsWith(step.id) && checkedSteps[k]) ? (
                          <div className="text-success">
                            <FaCheckCircle size={24} />
                            <div className="small mt-1">En cours</div>
                          </div>
                        ) : (
                          <div className="text-muted">
                            <FaClock size={24} />
                            <div className="small mt-1">À faire</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>

        {/* Call to Action */}
        <div className="text-center p-4 cta-section">
          <h5 className="fw-bold mb-3">Phase Do Terminée ?</h5>
          <p className="text-muted mb-4">
            Félicitations ! Vous avez terminé la phase de mise en œuvre. 
            Vous pouvez maintenant passer à la phase de vérification.
          </p>
          <Button 
            variant="warning" 
            size="lg" 
            className="px-5 py-3"
            onClick={() => handlePhaseClick('Check')}
          >
            <FaArrowRight className="me-2" />
            Passer à la phase Check
          </Button>
        </div>
      </div>
    );
  };

  // Check Phase Content
  const CheckPhaseContent = () => {
    const checkStepsData = [
      {
        id: '3.1',
        title: 'Surveillance, mesure, analyse et évaluation',
        subtitle: 'Mécanismes de surveillance du SMSI',
        icon: FaEye,
        color: '#f59e0b',
        critical: true,
        objectif: 'Mettre en place de mécanismes pour suivre, mesurer et analyser la performance du SMSI et l\'efficacité des contrôles.',
        processus: [
          'Définir les indicateurs de performance',
          'Mettre en place les mécanismes de surveillance',
          'Collecter et analyser les données',
          'Évaluer l\'efficacité des contrôles',
          'Établir les rapports de surveillance',
          'Maintenir les enregistrements'
        ],
        livrables: [
          'Indicateurs de performance (KPIs)',
          'Mécanismes de surveillance',
          'Rapports de surveillance',
          'Analyses de performance',
          'Enregistrements de surveillance'
        ],
        tips: [
          'Définissez des indicateurs clairs et mesurables',
          'Ne vous contentez pas de collecter des données, analysez-les'
        ]
      },
      {
        id: '3.2',
        title: 'Audit interne',
        subtitle: 'Évaluation de la conformité et de l\'efficacité',
        icon: FaCheck,
        color: '#06b6d4',
        critical: true,
        objectif: 'Réalisation d\'audits internes planifiés pour vérifier la conformité du SMSI aux exigences de la norme et aux exigences internes de l\'organisation.',
        processus: [
          'Planifier l\'audit interne',
          'Préparer les checklists et outils',
          'Effectuer l\'audit',
          'Rédiger le rapport d\'audit',
          'Suivre les actions correctives'
        ],
        livrables: [
          'Plan d\'audit interne',
          'Checklists d\'audit',
          'Rapport d\'audit interne',
          'Registre des non-conformités',
          'Plan d\'actions correctives'
        ],
        tips: [
          'L\'audit interne doit être effectué par des auditeurs compétents et indépendants',
          'Documentez toutes les non-conformités pour l\'amélioration continue'
        ]
      },
      {
        id: '3.3',
        title: 'Revue de direction',
        subtitle: 'Examen formel du SMSI',
        icon: FaUsers,
        color: '#8b5cf6',
        critical: true,
        objectif: 'Examen périodique du SMSI par la haute direction pour s\'assurer de sa pertinence, de son adéquation et de son efficacité continues.',
        processus: [
          'Préparer les données pour la revue',
          'Convoquer la revue de direction',
          'Présenter les résultats du SMSI',
          'Prendre des décisions stratégiques',
          'Documenter les décisions',
          'Suivre les actions décidées'
        ],
        livrables: [
          'Compte-rendu de revue de direction',
          'Décisions stratégiques',
          'Plan d\'actions approuvé',
          'Engagement renouvelé de la direction',
          'Suivi des actions'
        ],
        tips: [
          'La revue de direction est un moment clé',
          'Tous les intrants doivent être préparés et les décisions documentées'
        ]
      }
    ];

    return (
      <div ref={checkSectionRef}>
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h3 className="fw-bold text-warning mb-0">
            <FaEye className="me-2" />
            CHECK : Surveillance et Mesure
          </h3>
          <Badge bg="warning" text="dark" className="fs-6 px-3 py-2">
            Progression: {Math.round(checkProgress)}%
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <ProgressBar 
            now={checkProgress} 
            variant="warning" 
            className="mb-2"
            style={{ height: '12px', borderRadius: '6px' }}
          />
          <small className="text-muted">
            {Math.round(checkProgress)}% complété - {checkSteps.filter(stepId => 
              Object.keys(checkedSteps).some(key => key.startsWith(stepId) && checkedSteps[key])
            ).length} sur 3 étapes
          </small>
        </div>

        {/* Check Steps */}
        <Accordion className="mb-4" defaultActiveKey={checkStepsData.map(s => s.id)}>
          {checkStepsData.map((step) => (
            <Accordion.Item eventKey={step.id} key={step.id} className="mb-3">
              <Accordion.Header>
                <div className="d-flex align-items-center w-100">
                  <div 
                    className="me-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: step.color,
                      borderRadius: '50%',
                      color: 'white'
                    }}
                  >
                    <step.icon size={20} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-bold">{step.title}</div>
                    <small className="text-muted">{step.subtitle}</small>
                  </div>
                  <div className="ms-3">
                    {step.critical && (
                      <Badge bg="danger" className="me-2">
                        Critique
                      </Badge>
                    )}
                    <Badge bg="light" text="dark" className="border">
                      {step.id}
                    </Badge>
                  </div>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                <div className="row">
                  <div className="col-md-8">
                    {/* Objectif */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3">
                        <FaInfoCircle className="me-2" />
                        Objectif
                      </h6>
                      <p className="text-muted">
                        <strong>Objectif :</strong> {step.objectif}
                      </p>
                    </div>

                    {/* Processus Guidé */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-success mb-3">
                        <FaCheck className="me-2" />
                        Processus Guidé
                      </h6>
                      <ul className="list-unstyled">
                        {step.processus.map((process, idx) => (
                          <li key={idx} className="mb-2">
                            <Form.Check
                              type="checkbox"
                              label={process}
                              checked={!!checkedSteps[`${step.id}-${idx}`]}
                              onChange={() => handleCheckboxChange(step.id, idx)}
                              className="fw-normal"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Livrables */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-info mb-3">
                        <FaFileAlt className="me-2" />
                        Livrables
                      </h6>
                      <p className="text-muted">
                        <strong>Livrables :</strong> {step.livrables.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="col-md-4">
                    {/* Conseils et Astuces */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-warning mb-3">
                        <FaInfoCircle className="me-2" />
                        Conseils & Astuces
                      </h6>
                      <div className="bg-light p-3 rounded">
                        {step.tips.map((tip, idx) => (
                          <div key={idx} className="mb-2">
                            <small className="text-muted">
                              <FaExclamationTriangle className="me-1 text-warning" />
                              {tip}
                            </small>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Statut de l'étape */}
                    <div className="text-center">
                      <div className="bg-light p-3 rounded">
                        <h6 className="fw-bold mb-2">Statut</h6>
                        {Object.keys(checkedSteps).some(k => k.startsWith(step.id) && checkedSteps[k]) ? (
                          <div className="text-success">
                            <FaCheckCircle size={24} />
                            <div className="small mt-1">En cours</div>
                          </div>
                        ) : (
                          <div className="text-muted">
                            <FaClock size={24} />
                            <div className="small mt-1">À faire</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>

        {/* Call to Action */}
        <div className="text-center p-4 cta-section">
          <h5 className="fw-bold mb-3">Phase Check Terminée ?</h5>
          <p className="text-muted mb-4">
            Félicitations ! Vous avez terminé la phase de vérification. 
            Vous pouvez maintenant passer à la phase d'amélioration continue.
          </p>
          <Button 
            variant="info" 
            size="lg" 
            className="px-5 py-3"
            onClick={() => handlePhaseClick('Act')}
          >
            <FaArrowRight className="me-2" />
            Passer à la phase Act
          </Button>
        </div>
      </div>
    );
  };

  // Act Phase Content
  const ActPhaseContent = () => {
    const actStepsData = [
      {
        id: '4.1',
        title: 'Traitement des non-conformités',
        subtitle: 'Identification et correction des écarts',
        icon: FaExclamationTriangle,
        color: '#8b5cf6',
        critical: true,
        objectif: 'Identifier, analyser les causes profondes, mettre en œuvre et vérifier l\'efficacité des actions correctives pour les écarts identifiés.',
        processus: [
          'Identifier les non-conformités',
          'Analyser les causes profondes',
          'Mettre en œuvre les actions correctives',
          'Vérifier l\'efficacité des actions',
          'Documenter les actions prises',
          'Maintenir le registre des non-conformités'
        ],
        livrables: [
          'Registre des non-conformités',
          'Analyse des causes profondes',
          'Actions correctives implémentées',
          'Preuves de vérification',
          'Documentation des actions'
        ],
        tips: [
          'Ne cachez jamais les non-conformités',
          'Chaque non-conformité est une opportunité d\'amélioration'
        ]
      },
      {
        id: '4.2',
        title: 'Amélioration continue',
        subtitle: 'Processus d\'amélioration continue du SMSI',
        icon: FaCog,
        color: '#06b6d4',
        critical: true,
        objectif: 'Rechercher et mettre en œuvre d\'opportunités d\'amélioration pour augmenter la pertinence, l\'adéquation et l\'efficacité du SMSI.',
        processus: [
          'Identifier les opportunités d\'amélioration',
          'Analyser les retours d\'expérience',
          'Mettre en œuvre les améliorations',
          'Vérifier l\'efficacité des améliorations',
          'Mettre à jour la documentation',
          'Maintenir le processus d\'amélioration'
        ],
        livrables: [
          'Plan d\'amélioration continue',
          'Actions d\'amélioration implémentées',
          'Évaluation de l\'efficacité',
          'Mises à jour des documents',
          'Processus d\'amélioration maintenu'
        ],
        tips: [
          'Le SMSI n\'est pas statique',
          'Il doit évoluer avec l\'organisation, les menaces et les technologies'
        ]
      }
    ];

    return (
      <div ref={actSectionRef}>
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h3 className="fw-bold text-info mb-0">
            <FaCog className="me-2" />
            ACT : Maintenir et Améliorer
          </h3>
          <Badge bg="info" className="fs-6 px-3 py-2">
            Progression: {Math.round(actProgress)}%
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <ProgressBar 
            now={actProgress} 
            variant="info" 
            className="mb-2"
            style={{ height: '12px', borderRadius: '6px' }}
          />
          <small className="text-muted">
            {Math.round(actProgress)}% complété - {actSteps.filter(stepId => 
              Object.keys(checkedSteps).some(key => key.startsWith(stepId) && checkedSteps[key])
            ).length} sur 2 étapes
          </small>
        </div>

        {/* Act Steps */}
        <Accordion className="mb-4" defaultActiveKey={actStepsData.map(s => s.id)}>
          {actStepsData.map((step) => (
            <Accordion.Item eventKey={step.id} key={step.id} className="mb-3">
              <Accordion.Header>
                <div className="d-flex align-items-center w-100">
                  <div 
                    className="me-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: step.color,
                      borderRadius: '50%',
                      color: 'white'
                    }}
                  >
                    <step.icon size={20} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="fw-bold">{step.title}</div>
                    <small className="text-muted">{step.subtitle}</small>
                  </div>
                  <div className="ms-3">
                    {step.critical && (
                      <Badge bg="danger" className="me-2">
                        Critique
                      </Badge>
                    )}
                    <Badge bg="light" text="dark" className="border">
                      {step.id}
                    </Badge>
                  </div>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                <div className="row">
                  <div className="col-md-8">
                    {/* Objectif */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3">
                        <FaInfoCircle className="me-2" />
                        Objectif
                      </h6>
                      <p className="text-muted">
                        <strong>Objectif :</strong> {step.objectif}
                      </p>
                    </div>

                    {/* Processus Guidé */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-success mb-3">
                        <FaCheck className="me-2" />
                        Processus Guidé
                      </h6>
                      <ul className="list-unstyled">
                        {step.processus.map((process, idx) => (
                          <li key={idx} className="mb-2">
                            <Form.Check
                              type="checkbox"
                              label={process}
                              checked={!!checkedSteps[`${step.id}-${idx}`]}
                              onChange={() => handleCheckboxChange(step.id, idx)}
                              className="fw-normal"
                            />
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Livrables */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-info mb-3">
                        <FaFileAlt className="me-2" />
                        Livrables
                      </h6>
                      <p className="text-muted">
                        <strong>Livrables :</strong> {step.livrables.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="col-md-4">
                    {/* Conseils et Astuces */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-warning mb-3">
                        <FaInfoCircle className="me-2" />
                        Conseils & Astuces
                      </h6>
                      <div className="bg-light p-3 rounded">
                        {step.tips.map((tip, idx) => (
                          <div key={idx} className="mb-2">
                            <small className="text-muted">
                              <FaExclamationTriangle className="me-1 text-warning" />
                              {tip}
                            </small>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Statut de l'étape */}
                    <div className="text-center">
                      <div className="bg-light p-3 rounded">
                        <h6 className="fw-bold mb-2">Statut</h6>
                        {Object.keys(checkedSteps).some(k => k.startsWith(step.id) && checkedSteps[k]) ? (
                          <div className="text-success">
                            <FaCheckCircle size={24} />
                            <div className="small mt-1">En cours</div>
                          </div>
                        ) : (
                          <div className="text-muted">
                            <FaClock size={24} />
                            <div className="small mt-1">À faire</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>

        {/* Final Call to Action */}
        <div className="text-center p-5 celebration-section">
          <div className="mb-4">
            <FaCheckCircle size={64} className="text-success mb-3 celebration-icon" />
            <h3 className="fw-bold text-success mb-3">🎉 Cycle PDCA Terminé !</h3>
            <p className="text-muted lead mb-4">
              Félicitations ! Vous avez complété l'ensemble du cycle PDCA pour votre SMSI ISO 27001. 
              Votre organisation a maintenant un système de management de la sécurité de l'information 
              robuste et prêt pour l'audit de certification.
            </p>
          </div>
          
          <div className="row justify-content-center">
            <div className="col-md-6 mb-3">
              <Button 
                variant="success" 
                size="lg" 
                className="w-100 px-4 py-3"
                onClick={() => alert('Navigation vers le Tableau de Bord')}
              >
                <FaRoute className="me-2" />
                Retourner au Tableau de Bord
              </Button>
            </div>
            <div className="col-md-6 mb-3">
              <Button 
                variant="primary" 
                size="lg" 
                className="w-100 px-4 py-3"
                onClick={() => alert('Navigation vers l\'audit de certification')}
              >
                <FaShieldAlt className="me-2" />
                Prêt pour l'audit de certification
              </Button>
            </div>
          </div>
          
          <div className="mt-4">
            <small className="text-muted">
              <FaInfoCircle className="me-1" />
              Le cycle PDCA est continu - vous pouvez recommencer à tout moment pour maintenir et améliorer votre SMSI.
            </small>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Container className="mt-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-gradient mb-4">
          <FaRoute className="me-3" />
          Roadmap d'Implémentation ISO 27001:2022
        </h1>
        <p className="text-muted lead mb-4">
          Guide interactif pour implémenter votre SMSI selon le cycle PDCA
        </p>
        <div className="bg-light p-3 rounded-3 d-inline-block">
          <small className="text-muted">
            <FaInfoCircle className="me-2" />
            Sélectionnez une phase pour explorer les détails de l'implémentation
          </small>
        </div>
      </div>

      {/* Interactive PDCA Circle */}
      <PDCACircle />

      {/* Content Sections */}
      <div className="mt-5">
        {activePhase === 'Plan' && <PlanPhaseContent />}
        
        {activePhase === 'Do' && <DoPhaseContent />}

        {activePhase === 'Check' && <CheckPhaseContent />}

        {activePhase === 'Act' && <ActPhaseContent />}
      </div>
    </Container>
  );
};

export default RoadmapPage;

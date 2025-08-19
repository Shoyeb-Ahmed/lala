import { Idea, Filters, Difficulty, Timeframe, PromptBundle, GenerationPools } from './types';
import { SeededRandom, generateSeed } from './seed';
import { deduplicateIdeas, isSimilarToExisting } from './dedupe';

// Content pools for generation
const pools: GenerationPools = {
  domains: [
    'Web Development', 'Mobile Apps', 'Machine Learning', 'IoT', 'Blockchain',
    'Game Development', 'Data Science', 'Cybersecurity', 'AR/VR', 'Cloud Computing',
    'DevOps', 'Computer Vision', 'Natural Language Processing', 'Robotics',
    'Distributed Systems', 'Microservices', 'Real-time Systems', 'Database Systems',
    'Network Programming', 'Operating Systems', 'Compilers', 'Computer Graphics',
    'Human-Computer Interaction', 'Software Engineering', 'Algorithms'
  ],
  stacks: [
    'React', 'Next.js', 'Vue.js', 'Angular', 'Node.js', 'Express', 'FastAPI',
    'Django', 'Flask', 'Spring Boot', 'Laravel', 'Ruby on Rails', 'ASP.NET',
    'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'SQLite', 'Firebase',
    'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'TensorFlow', 'PyTorch',
    'React Native', 'Flutter', 'Ionic', 'Unity', 'Unreal Engine',
    'Arduino', 'Raspberry Pi', 'Ethereum', 'Solidity', 'WebGL', 'Three.js',
    'OpenCV', 'Scikit-learn', 'Pandas', 'NumPy', 'D3.js', 'Chart.js'
  ],
  constraints: [
    'Offline-first', 'Privacy-first', 'Real-time', 'Low-latency', 'High-performance',
    'Scalable', 'Accessible', 'Mobile-responsive', 'Cross-platform',
    'Open-source', 'Lightweight', 'Secure', 'Energy-efficient',
    'Fault-tolerant', 'Distributed', 'Microservices-based', 'Serverless',
    'Progressive Web App', 'Multi-tenant', 'Internationalized'
  ],
  prefixes: [
    'Smart', 'Intelligent', 'Automated', 'Real-time', 'Distributed', 'Cloud-based',
    'Edge-aware', 'AI-powered', 'Blockchain-based', 'IoT-enabled', 'Voice-controlled',
    'Gesture-based', 'Context-aware', 'Adaptive', 'Self-healing', 'Predictive',
    'Collaborative', 'Social', 'Gamified', 'Personalized', 'Augmented'
  ],
  suffixes: [
    'Platform', 'System', 'Application', 'Tool', 'Dashboard', 'Interface',
    'Engine', 'Framework', 'Library', 'Service', 'API', 'Bot', 'Assistant',
    'Analyzer', 'Monitor', 'Tracker', 'Optimizer', 'Predictor', 'Generator',
    'Simulator', 'Visualizer', 'Manager', 'Controller', 'Scheduler'
  ],
  technologies: [
    'Machine Learning', 'Computer Vision', 'Natural Language Processing',
    'Blockchain', 'IoT', 'AR/VR', 'WebRTC', 'GraphQL', 'Serverless',
    'Microservices', 'WebAssembly', 'Progressive Web Apps', 'TinyML',
    'Edge Computing', 'Quantum Computing', 'Federated Learning'
  ],
  contexts: [
    'Healthcare', 'Education', 'E-commerce', 'Finance', 'Transportation',
    'Agriculture', 'Entertainment', 'Social Media', 'News', 'Weather',
    'Sports', 'Travel', 'Food', 'Environment', 'Energy', 'Smart Cities',
    'Emergency Services', 'Government', 'Non-profit', 'Research'
  ]
};

// Blacklist for content safety
const blacklist = [
  'hack', 'crack', 'piracy', 'illegal', 'adult', 'gambling', 'weapon',
  'violence', 'harm', 'steal', 'cheat', 'fraud', 'scam', 'spam'
];

/**
 * Check if text contains blacklisted terms
 */
const containsBlacklistedContent = (text: string): boolean => {
  const lowerText = text.toLowerCase();
  return blacklist.some(term => lowerText.includes(term));
};

/**
 * Generate a single project idea
 */
export const generateIdea = (filters: Filters, seed: string, counter: number = 0): Idea => {
  const rng = new SeededRandom(`${seed}-${counter}`);
  
  // Select based on filters or fallback to all options
  const availableDomains = filters.domains.length > 0 ? filters.domains : pools.domains;
  const availableDifficulties = filters.difficulties.length > 0 ? filters.difficulties : ['Beginner', 'Intermediate', 'Advanced'];
  const availableTimeframes = filters.timeframes.length > 0 ? filters.timeframes : ['Weekend', 'Short', 'Full'];
  const availableStacks = filters.stacks.length > 0 ? filters.stacks : pools.stacks;
  const availableConstraints = filters.constraints.length > 0 ? filters.constraints : pools.constraints;

  // Basic selections
  const domain = rng.choice(availableDomains);
  const difficulty = rng.choice(availableDifficulties) as Difficulty;
  const timeframe = rng.choice(availableTimeframes) as Timeframe;
  
  // Tech stack (2-5 technologies)
  const stackCount = rng.randInt(2, 6);
  const stack = rng.sample(availableStacks, stackCount);
  
  // Constraints (1-3)
  const constraintCount = rng.randInt(1, 4);
  const constraints = rng.sample(availableConstraints, constraintCount);
  
  // Generate title
  const prefix = rng.choice(pools.prefixes);
  const tech = rng.choice(pools.technologies);
  const suffix = rng.choice(pools.suffixes);
  const context = rng.choice(pools.contexts);
  
  const titlePatterns = [
    `${prefix} ${context} ${suffix}`,
    `${tech}-based ${context} ${suffix}`,
    `${prefix} ${tech} ${suffix} for ${context}`,
    `${context} ${suffix} with ${tech} & ${constraints[0]}`
  ];
  
  const title = rng.choice(titlePatterns);
  
  // Generate summary
  const summaryTemplates = [
    `A ${domain.toLowerCase()} solution that uses ${tech.toLowerCase()} to solve ${context.toLowerCase()} challenges with ${constraints.join(' and ').toLowerCase()} approach.`,
    `${difficulty} level ${domain.toLowerCase()} project focusing on ${context.toLowerCase()} using ${stack.slice(0, 2).join(' and ')}.`,
    `${title} combines ${tech.toLowerCase()} with modern ${domain.toLowerCase()} practices to deliver ${constraints[0].toLowerCase()} solutions.`
  ];
  
  const summary = rng.choice(summaryTemplates);
  
  // Generate spec based on difficulty
  const generateSpec = () => {
    const baseUserStories = [
      `User can interact with the ${suffix.toLowerCase()}`,
      `System provides real-time feedback`,
      `Data is stored and retrieved efficiently`
    ];
    
    const baseDataModel = [
      'User', 'Session', 'Data'
    ];
    
    const baseMetrics = [
      'Response time < 2s',
      'System uptime > 99%'
    ];
    
    const baseStretch = [
      'Advanced analytics',
      'Mobile app version'
    ];
    
    if (difficulty === 'Beginner') {
      return {
        userStories: baseUserStories.slice(0, 2),
        dataModel: baseDataModel.slice(0, 2),
        metrics: baseMetrics.slice(0, 1),
        stretch: baseStretch.slice(0, 1)
      };
    } else if (difficulty === 'Intermediate') {
      return {
        userStories: [...baseUserStories, `Admin can manage ${context.toLowerCase()} settings`],
        dataModel: [...baseDataModel, 'Configuration'],
        metrics: [...baseMetrics, 'User satisfaction > 4.0/5'],
        stretch: [...baseStretch, 'API documentation']
      };
    } else {
      return {
        userStories: [...baseUserStories, `Admin can manage ${context.toLowerCase()} settings`, 'System handles edge cases gracefully'],
        dataModel: [...baseDataModel, 'Configuration', 'Analytics', 'Logs'],
        metrics: [...baseMetrics, 'User satisfaction > 4.0/5', 'Error rate < 0.1%'],
        stretch: [...baseStretch, 'API documentation', 'Machine learning insights', 'Performance monitoring']
      };
    }
  };
  
  const idea: Idea = {
    id: `${seed}-${counter}`,
    title,
    summary,
    domain,
    difficulty,
    stack,
    constraints,
    timeframe,
    spec: generateSpec(),
    seed: `${seed}-${counter}`
  };
  
  return idea;
};

/**
 * Generate multiple unique project ideas
 */
export const generateIdeas = (
  filters: Filters,
  count: number = 5,
  existingIdeas: Idea[] = []
): Idea[] => {
  const ideas: Idea[] = [];
  const seed = generateSeed(filters);
  let counter = 0;
  let attempts = 0;
  const maxAttempts = count * 10; // Prevent infinite loops
  
  while (ideas.length < count && attempts < maxAttempts) {
    const idea = generateIdea(filters, seed, counter);
    
    // Check for blacklisted content
    if (containsBlacklistedContent(idea.title + ' ' + idea.summary)) {
      counter++;
      attempts++;
      continue;
    }
    
    // Check similarity with existing ideas and current batch
    const allExisting = [...existingIdeas, ...ideas];
    if (!isSimilarToExisting(idea, allExisting)) {
      ideas.push(idea);
    }
    
    counter++;
    attempts++;
  }
  
  return deduplicateIdeas(ideas);
};

/**
 * Generate surprise ideas ignoring most filters
 */
export const generateSurpriseIdeas = (
  count: number = 5,
  existingIdeas: Idea[] = []
): Idea[] => {
  const surpriseFilters: Filters = {
    domains: [],
    difficulties: [],
    timeframes: [],
    stacks: [],
    constraints: []
  };
  
  return generateIdeas(surpriseFilters, count, existingIdeas);
};

/**
 * Generate prompts for an idea
 */
export const generatePrompts = (idea: Idea): PromptBundle => {
  const buildPrompt = `Create a ${idea.difficulty.toLowerCase()}-level ${idea.domain.toLowerCase()} project: "${idea.title}"

Summary: ${idea.summary}

Technical Requirements:
- Tech Stack: ${idea.stack.join(', ')}
- Constraints: ${idea.constraints.join(', ')}
- Timeframe: ${idea.timeframe}

User Stories:
${idea.spec.userStories.map((story, i) => `${i + 1}. ${story}`).join('\n')}

Data Model:
${idea.spec.dataModel.map((model, i) => `${i + 1}. ${model}`).join('\n')}

Please provide:
1. Complete project structure with files and folders
2. Core implementation with working code
3. Database schema (if applicable)
4. API endpoints (if applicable)
5. Basic styling and responsive design
6. Error handling and validation
7. README with setup instructions

Focus on production-ready code with best practices, proper error handling, and clear documentation.`;

  const planPrompt = `Create a detailed project plan for: "${idea.title}"

Project Overview: ${idea.summary}

Specifications:
- Domain: ${idea.domain}
- Difficulty: ${idea.difficulty}
- Timeframe: ${idea.timeframe}
- Tech Stack: ${idea.stack.join(', ')}
- Constraints: ${idea.constraints.join(', ')}

Requirements:
User Stories:
${idea.spec.userStories.map((story, i) => `${i + 1}. ${story}`).join('\n')}

Data Model:
${idea.spec.dataModel.map((model, i) => `${i + 1}. ${model}`).join('\n')}

Success Metrics:
${idea.spec.metrics.map((metric, i) => `${i + 1}. ${metric}`).join('\n')}

Stretch Goals:
${idea.spec.stretch.map((goal, i) => `${i + 1}. ${goal}`).join('\n')}

Please provide:
1. Detailed project timeline with milestones
2. Technical architecture and system design
3. Risk assessment and mitigation strategies
4. Testing strategy and test cases
5. Deployment and maintenance plan
6. Resource requirements and team structure
7. Success criteria and evaluation methods

Format as a professional project requirements document (PRD/SRS).`;

  return {
    buildPrompt,
    planPrompt
  };
};

// Sample idea for demonstration
export const SAMPLE_IDEA: Idea = {
  id: 'sample-bus-predictor',
  title: 'Edge-Aware Bus Crowding Predictor with TinyML & On-Device Caching',
  summary: 'Predicts bus crowding in Dhaka using on-device TinyML and anonymous accelerometer/Wi-Fi patterns; works offline and syncs when online.',
  domain: 'Machine Learning',
  difficulty: 'Advanced',
  stack: ['Next.js', 'FastAPI', 'SQLite', 'TensorFlow Lite', 'Web Workers'],
  constraints: ['Offline-first', 'Privacy-first'],
  timeframe: 'Short',
  spec: {
    userStories: [
      'Commuter sees next-hour crowd score for their bus route',
      'Operator flags crowded routes for additional buses',
      'System learns patterns without storing personal data'
    ],
    dataModel: [
      'Route (id, name, stops)',
      'Stop (id, location, route_id)',
      'Timeslot (route_id, stop_id, hour, crowd_score)',
      'CrowdScore (timestamp, route_id, score, confidence)'
    ],
    metrics: [
      'MAE < 0.15 for crowd predictions',
      'P95 latency < 120ms on low-end Android',
      'Offline functionality for 24+ hours'
    ],
    stretch: [
      'Federated learning across devices',
      'Explainability dashboard showing prediction factors',
      'Integration with city transport API'
    ]
  },
  seed: 'sample-seed'
};
export const mockAgents = [
  {
    id: 1,
    name: 'Customer Support Agent',
    agentId: 'CSA-001',
    pipelineType: 'Cascaded',
    sttProvider: 'Deepgram',
    llmProvider: 'OpenAI',
    ttsProvider: 'ElevenLabs',
    transport: 'Plivo',
    status: 'Active',
    environment: 'production',
    assignedCustomers: ['Acme Corp', 'Tech Solutions'],
    promptId: 'customer-support-v1',
    configVersion: '1.2.0',
    createdAt: '2024-01-15',
    lastModified: '2024-01-20'
  },
  {
    id: 2,
    name: 'Sales Assistant',
    agentId: 'SA-002',
    pipelineType: 'Speech-to-Speech',
    stsProvider: 'Cartesia',
    transport: 'Plivo',
    status: 'Active',
    environment: 'production',
    assignedCustomers: ['Marketing Inc'],
    promptId: 'sales-assistant-v2',
    configVersion: '2.1.0',
    createdAt: '2024-01-10',
    lastModified: '2024-01-18'
  },
  {
    id: 3,
    name: 'Tech Support Bot',
    agentId: 'TSB-003',
    pipelineType: 'Cascaded',
    sttProvider: 'AssemblyAI',
    llmProvider: 'Anthropic',
    ttsProvider: 'Cartesia',
    transport: 'Plivo',
    status: 'Development',
    environment: 'development',
    assignedCustomers: [],
    promptId: 'tech-support-v1',
    configVersion: '1.0.0',
    createdAt: '2024-01-25',
    lastModified: '2024-01-25'
  }
];

export const mockCustomers = [
  {
    id: 1,
    name: 'Acme Corp',
    email: 'admin@acme.com',
    username: 'acme_admin',
    assignedAgents: [1],
    status: 'Active',
    createdAt: '2024-01-01',
    lastLogin: '2024-01-20'
  },
  {
    id: 2,
    name: 'Tech Solutions',
    email: 'contact@techsolutions.com',
    username: 'tech_admin',
    assignedAgents: [1],
    status: 'Active',
    createdAt: '2024-01-05',
    lastLogin: '2024-01-19'
  },
  {
    id: 3,
    name: 'Marketing Inc',
    email: 'info@marketing.com',
    username: 'marketing_admin',
    assignedAgents: [2],
    status: 'Active',
    createdAt: '2024-01-10',
    lastLogin: '2024-01-18'
  }
];

export const mockPrompts = [
  {
    id: 'customer-support-v1',
    name: 'Customer Support Assistant',
    description: 'Friendly and helpful customer support prompt',
    currentVersion: '1.2',
    label: 'production',
    lastUpdated: '2024-01-20',
    content: 'You are a helpful customer support assistant. Always be polite and professional...'
  },
  {
    id: 'sales-assistant-v2',
    name: 'Sales Assistant',
    description: 'Persuasive sales conversation prompt',
    currentVersion: '2.1',
    label: 'production',
    lastUpdated: '2024-01-18',
    content: 'You are a skilled sales assistant. Focus on understanding customer needs...'
  },
  {
    id: 'tech-support-v1',
    name: 'Technical Support',
    description: 'Technical troubleshooting and support',
    currentVersion: '1.0',
    label: 'development',
    lastUpdated: '2024-01-25',
    content: 'You are a technical support specialist. Provide clear, step-by-step solutions...'
  }
];

export const mockBlogPosts = [
  {
    id: 1,
    title: 'Getting Started with Voice Agents',
    summary: 'Learn the basics of setting up and configuring your first voice agent.',
    content: 'Voice agents are transforming customer interactions...',
    author: 'Admin Team',
    date: '2024-01-20',
    category: 'Getting Started'
  },
  {
    id: 2,
    title: 'Best Practices for Prompt Engineering',
    summary: 'Tips and techniques for creating effective prompts for your voice agents.',
    content: 'Effective prompt engineering is crucial for optimal agent performance...',
    author: 'Technical Team',
    date: '2024-01-18',
    category: 'Best Practices'
  },
  {
    id: 3,
    title: 'Understanding Pipeline Types',
    summary: 'A comprehensive guide to Cascaded vs Speech-to-Speech pipelines.',
    content: 'Different pipeline types serve different use cases...',
    author: 'Product Team',
    date: '2024-01-15',
    category: 'Technical Guide'
  }
];

export const providerOptions = {
  stt: [
    { value: 'Deepgram', label: 'Deepgram' },
    { value: 'AssemblyAI', label: 'AssemblyAI' },
    { value: 'Whisper', label: 'OpenAI Whisper' }
  ],
  llm: [
    { value: 'OpenAI', label: 'OpenAI GPT' },
    { value: 'Anthropic', label: 'Anthropic Claude' },
    { value: 'Google', label: 'Google PaLM' }
  ],
  tts: [
    { value: 'ElevenLabs', label: 'ElevenLabs' },
    { value: 'Cartesia', label: 'Cartesia' },
    { value: 'OpenAI', label: 'OpenAI TTS' }
  ],
  sts: [
    { value: 'Cartesia', label: 'Cartesia STS' },
    { value: 'ElevenLabs', label: 'ElevenLabs STS' }
  ],
  transport: [
    { value: 'Plivo', label: 'Plivo' },
    { value: 'Twilio', label: 'Twilio' },
    { value: 'Vonage', label: 'Vonage' }
  ]
};
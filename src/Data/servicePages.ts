export interface ServicePage {
  slug: string;
  serviceId?: number;
  label: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  capabilities: string[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
}

// Core offerings already present in services.json. Proposed industries,
// certifications, pricing and additional offerings are deliberately excluded.
export const servicePages: ServicePage[] = [
  {
    slug: 'blockchain-development', label: 'Blockchain Development',
    title: 'Custom Blockchain Development Company | Cyphrix',
    description: 'Build blockchain solutions with Cyphrix Technologies. Explore custom development, smart contracts, enterprise networks and Web3 integration.',
    heading: 'Blockchain Development Services',
    intro: 'Build a blockchain product around your requirements, from feasibility and architecture to smart contracts, application integration and deployment.',
    capabilities: ['Blockchain consulting and architecture', 'Proof of concept and MVP development', 'Smart contract engineering', 'Permissioned blockchain networks', 'dApp and application integration', 'Functional and security testing'],
    deliverables: ['Agreed requirements and technical architecture', 'Implementation and test results within the project scope', 'Deployment documentation and handover'],
    faqs: [
      { question: 'How much does blockchain development cost?', answer: 'Cost depends on the platform, application features, integrations and security requirements. We define the scope before providing an estimate.' },
      { question: 'Which blockchain platform is best?', answer: 'Platform selection depends on transaction requirements, access controls, performance needs and the existing technology stack.' },
      { question: 'Can blockchain integrate with existing software?', answer: 'APIs, middleware and application integrations can connect blockchain functionality with existing systems. Feasibility is assessed during discovery.' },
    ],
  },
  {
    slug: 'blockchain-poc-development', serviceId: 1, label: 'Blockchain PoC & MVP',
    title: 'Blockchain PoC & MVP Development Services | Cyphrix',
    description: 'Validate your blockchain idea with Cyphrix Technologies through proof of concept, technical feasibility, prototype and MVP development services.',
    heading: 'Blockchain PoC & MVP Development',
    intro: 'Test the essential assumptions behind your blockchain idea before committing to full-scale development. Start with a focused prototype and measurable success criteria.',
    capabilities: ['Business and technical feasibility assessment', 'Blockchain architecture design', 'Smart contract prototyping', 'Functional prototype development', 'Minimum viable product development'],
    deliverables: ['Defined requirements and success criteria', 'Working prototype or MVP within the agreed scope', 'Technical findings and a production development roadmap'],
    faqs: [
      { question: 'What is the difference between a PoC, prototype and MVP?', answer: 'A proof of concept tests technical feasibility. A prototype demonstrates product behavior. An MVP offers essential functionality for user feedback.' },
      { question: 'Can a PoC become a production application?', answer: 'A PoC can inform production development, but additional architecture, testing, security review and operational work may be needed before release.' },
      { question: 'How long does PoC development take?', answer: 'The timeline depends on the concept, technical complexity and functionality included in the agreed scope.' },
    ],
  },
  {
    slug: 'smart-contract-development', serviceId: 2, label: 'Smart Contract Development',
    title: 'Smart Contract Development Company | Cyphrix',
    description: 'Develop customized smart contracts with Cyphrix Technologies. Solidity programming, ERC-20 tokens, gas optimization, testing and blockchain deployment.',
    heading: 'Smart Contract Development Services',
    intro: 'Translate application rules into tested smart contracts, with security-focused architecture, gas optimization and deployment support.',
    capabilities: ['Custom smart contract architecture', 'Ethereum and TRON contract development', 'Token and automation contracts', 'Gas optimization', 'Upgrade and deployment planning'],
    deliverables: ['Contract implementation for the agreed requirements', 'Tests and security review findings', 'Testnet validation and deployment documentation'],
    faqs: [
      { question: 'Can you develop customized token contracts?', answer: 'Token functionality can be tailored to the project requirements and supported standards, including ERC-20 contracts.' },
      { question: 'Can smart contracts be upgraded?', answer: 'Upgradeability must be designed into the architecture. It introduces access-control and governance considerations that need explicit review.' },
      { question: 'Are smart contracts completely secure?', answer: 'No development or audit process can eliminate every risk. Testing, independent review and operational controls help reduce exposure.' },
    ],
  },
  {
    slug: 'smart-contract-audit', serviceId: 3, label: 'Smart Contract Audit',
    title: 'Smart Contract Audit & Blockchain Security | Cyphrix',
    description: 'Identify smart contract vulnerabilities with manual code review, Solidity security audits, static and dynamic analysis, and remediation verification.',
    heading: 'Smart Contract Audit Services',
    intro: 'Evaluate a defined codebase for vulnerabilities, business logic flaws and integration risks. Receive documented findings and practical remediation guidance.',
    capabilities: ['Manual smart contract code review', 'Static and dynamic analysis', 'Business logic verification', 'Risk classification and remediation guidance', 'Fix verification within the agreed engagement'],
    deliverables: ['Agreed scope and codebase reference', 'Audit report with severity and technical findings', 'Remediation status and documented limitations'],
    faqs: [
      { question: 'How much does a smart contract audit cost?', answer: 'Pricing depends on code size, complexity, architecture, dependencies and the agreed audit scope.' },
      { question: 'Can deployed smart contracts be audited?', answer: 'Yes. Available remediation options depend on the deployed contract architecture and its upgrade mechanisms.' },
      { question: 'Does an audit guarantee complete security?', answer: 'No. An audit assesses a defined codebase and scope at a particular time and cannot eliminate every possible security risk.' },
    ],
  },
  {
    slug: 'dapp-development', serviceId: 4, label: 'dApp Development',
    title: 'dApp Development Company & Services | Cyphrix',
    description: 'Build decentralized applications with Cyphrix Technologies. Custom dApps, Web3 interfaces, smart contracts and blockchain integration.',
    heading: 'Decentralized Application Development',
    intro: 'Connect your product interface, backend and smart contracts in a coherent Web3 application, with testing across the complete user journey.',
    capabilities: ['dApp architecture and frontend engineering', 'Smart contract integration', 'Web3 wallet connectivity', 'Backend and blockchain integration', 'Functional and integration testing'],
    deliverables: ['Application and integration architecture', 'Implemented application within the agreed scope', 'Test results and deployment handover'],
    faqs: [
      { question: 'Does every dApp require a token?', answer: 'No. Token functionality depends on the application requirements and business model.' },
      { question: 'Can an existing application integrate blockchain functionality?', answer: 'Existing applications can often be extended with smart contracts, blockchain APIs and wallet integrations after a feasibility assessment.' },
      { question: 'How much does dApp development cost?', answer: 'Costs depend on application features, blockchain platform, contract complexity and integrations.' },
    ],
  },
  {
    slug: 'private-blockchain-development', serviceId: 5, label: 'Private Blockchain',
    title: 'Private & Enterprise Blockchain Development | Cyphrix',
    description: 'Develop permissioned blockchain networks with Cyphrix Technologies. Enterprise architecture, Hyperledger solutions and business integration.',
    heading: 'Private Blockchain Development',
    intro: 'Design permissioned networks with defined participation, governance and integration requirements for enterprise applications.',
    capabilities: ['Enterprise blockchain feasibility and architecture', 'Permissioned network design', 'Hyperledger-based solutions', 'Access controls and governance design', 'Enterprise application integration'],
    deliverables: ['Network architecture and permission model', 'Scoped network and application implementation', 'Validation results and operational documentation'],
    faqs: [
      { question: 'How do public and private blockchains differ?', answer: 'Public blockchains generally support open participation. Private blockchains restrict access according to defined permissions.' },
      { question: 'Are private blockchains more scalable?', answer: 'Validation mechanisms can be tailored to enterprise workloads. Actual performance depends on architecture and infrastructure.' },
      { question: 'Can private blockchain integrate with existing systems?', answer: 'APIs and middleware can connect permissioned networks with existing enterprise applications.' },
    ],
  },
  {
    slug: 'ico-development', serviceId: 6, label: 'ICO & Token Development',
    title: 'ICO Development Company & Token Launch | Cyphrix',
    description: 'Build token offering infrastructure with Cyphrix Technologies: token contracts, distribution workflows, integration, security testing and deployment.',
    heading: 'ICO & Token Development Services',
    intro: 'Develop the technical infrastructure for token issuance and distribution, from token contract requirements to application integration and deployment.',
    capabilities: ['Token architecture and contract development', 'Token distribution workflows', 'Wallet and application integration', 'KYC/AML integration where scoped', 'Security testing and deployment support'],
    deliverables: ['Token requirements and contract implementation', 'Scoped application integrations and test results', 'Deployment documentation and handover'],
    faqs: [
      { question: 'Which blockchain can be used for token development?', answer: 'Platform selection depends on token functionality, transaction costs, wallet compatibility and technical requirements.' },
      { question: 'What does the engagement cover?', answer: 'The engagement covers the agreed technical implementation, testing and deployment work. Requirements and integrations are confirmed during discovery.' },
      { question: 'Does development guarantee fundraising success?', answer: 'No. Technical development cannot guarantee fundraising outcomes, regulatory approval or token value.' },
    ],
  },
];

export const servicePath = (service: ServicePage) => `/services/${service.slug}`;

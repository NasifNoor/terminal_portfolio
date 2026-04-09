import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'mhs-healthcare',
    title: 'MHS - Memorial Houston Medical',
    description: 'Enterprise-grade healthcare management platform serving hospitals and clinics with seamless operations.',
    role: 'Frontend Engineer',
    year: 2023,
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Material UI', 'FastAPI', 'PostgreSQL', 'Microservices'],
    challenges: [
      'Managing complex patient data flows across multiple modules (registration, diagnostics, billing)',
      'Building performant components for handling large datasets (patient records, medical history)',
      'Ensuring real-time synchronization between frontend and microservices backend',
      'Implementing role-based access control (doctors, nurses, administrators)',
    ],
    outcomes: [
      'Reduced patient registration time by 40% through optimized UI flows',
      'Achieved 98% uptime with microservices architecture',
      'Improved system performance: LCP 2.1s, CLS 0.08',
      'Successfully deployed across 15+ healthcare facilities',
    ],
    lighthouseMetrics: {
      performance: 92,
      accessibility: 95,
      bestPractices: 96,
      seo: 90,
      pwa: 88,
    },
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'ecomilli',
    title: 'ECOMILLI',
    description: 'Versatile web application with multivendor e-commerce, community, podcast, and resource-sharing modules.',
    role: 'Full Stack Frontend Developer',
    year: 2022,
    stack: ['React.js', 'Next.js', 'TypeScript', 'Bootstrap', 'Material UI', 'Spring Boot', 'WordPress (Headless CMS)', 'MySQL'],
    challenges: [
      'Integrating 4 distinct modules with seamless user experience',
      'Managing complex state across e-commerce, community, and podcast features',
      'Implementing real-time community interactions',
      'Optimizing multivendor product catalog performance',
    ],
    outcomes: [
      'Successfully launched all 4 modules with 99.9% uptime',
      'Increased user engagement by 65% through improved UX',
      'Handled 50,000+ concurrent users during peak times',
      'Seamless Headless CMS integration for content management',
    ],
    lighthouseMetrics: {
      performance: 88,
      accessibility: 92,
      bestPractices: 94,
      seo: 89,
      pwa: 85,
    },
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'family-search-audit',
    title: 'Curation Keying Audit Portal - Family Search',
    description: 'Audit and monitoring solution handling millions of records with data change tracking and detailed reporting.',
    role: 'Senior Frontend Engineer',
    year: 2021,
    stack: ['Angular', 'TypeScript', 'Bootstrap', 'SpringBoot', 'FastAPI', 'PostgreSQL', 'JasperReports'],
    challenges: [
      'Handling millions of records efficiently without performance degradation',
      'Building real-time data change tracking system',
      'Generating complex audit reports with filtering and export capabilities',
      'Implementing advanced search and pagination for large datasets',
    ],
    outcomes: [
      'Processed 10M+ records with 2-second load time',
      'Automated audit report generation, saving 15 hours/week',
      'Achieved 99.5% data accuracy through validation system',
      'Reduced audit cycle time by 50%',
    ],
    lighthouseMetrics: {
      performance: 85,
      accessibility: 94,
      bestPractices: 93,
      seo: 82,
      pwa: 80,
    },
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'nippon-middleware',
    title: 'Nippon Middleware',
    description: 'Web-based middleware application for managing shipment bookings and system communication.',
    role: 'Frontend Developer',
    year: 2021,
    stack: ['Angular', 'TypeScript', 'Bootstrap', 'Angular Material', 'SpringBoot', 'MySQL'],
    challenges: [
      'Building middleware to communicate between two complex systems',
      'Ensuring reliable shipment booking workflow',
      'Real-time status updates for shipments',
      'Handling multiple API integrations concurrently',
    ],
    outcomes: [
      'Reduced booking time from 20 minutes to 3 minutes',
      '99.2% system reliability',
      'Integrated seamlessly with Inditex systems',
      'Handled 1000+ daily shipment bookings',
    ],
    lighthouseMetrics: {
      performance: 87,
      accessibility: 91,
      bestPractices: 92,
      seo: 88,
      pwa: 84,
    },
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'bscl-billing',
    title: 'BSCL Billing System',
    description: 'Billing and revenue management system with automated invoicing and MIS report generation.',
    role: 'Frontend Engineer',
    year: 2020,
    stack: ['Angular', 'TypeScript', 'Bootstrap', 'Angular Material', 'SpringBoot', 'FastAPI', 'Jasper Report'],
    challenges: [
      'Building complex billing calculations and validations',
      'Generating detailed financial reports efficiently',
      'Handling large volume of invoices (10,000+/month)',
      'Implementing role-based billing workflows',
    ],
    outcomes: [
      'Automated 95% of invoicing process',
      'Reduced billing errors from 5% to 0.2%',
      'Generated financial reports in seconds vs. hours',
      'Improved cash flow tracking and payment reconciliation',
    ],
    lighthouseMetrics: {
      performance: 86,
      accessibility: 93,
      bestPractices: 94,
      seo: 85,
      pwa: 82,
    },
    liveUrl: '',
    githubUrl: '',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.id === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECTS.map((p) => p.id);
}

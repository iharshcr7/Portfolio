export interface Certification {
  id: string
  title: string
  provider: string
  aggregate: string
  description: string
  skills: string[]
  hours?: number
}

export const certifications: Certification[] = [
  {
    id: 'aws-machine-learning',
    title: 'Machine Learning',
    provider: 'AWS Academy',
    aggregate: '90 / 100',
    hours: 20,
    description:
      'Completed the AWS Academy Graduate - Machine Learning Foundations program: core machine learning concepts, data preparation, model development, evaluation methodologies and AI applications. Covered supervised and unsupervised learning, classification, regression, feature engineering and model performance assessment.',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Regression Models',
      'Data Processing',
      'Data Analysis',
      'Supervised Learning',
      'Unsupervised Learning',
      'Classification',
      'Feature Engineering',
    ],
  },
  {
    id: 'aws-data-engineering',
    title: 'Data Engineering',
    provider: 'AWS Academy',
    aggregate: '90 / 100',
    hours: 40,
    description:
      'Completed the AWS Academy Graduate - Data Engineering program: modern data engineering practices, data pipeline design, ETL processes, data storage solutions, data transformation techniques and cloud-based data architectures. Gained practical exposure to cloud data solutions and lifecycle management.',
    skills: [
      'Big Data',
      'Data Engineering',
      'Data Pipelining',
      'Data Warehousing',
      'Data Processing',
      'Data Analytics',
      'Data Transformation',
      'Data Architecture',
      'Data Integration',
      'ETL',
    ],
  },
  {
    id: 'aws-nlp',
    title: 'Natural Language Processing',
    provider: 'AWS',
    aggregate: '84.38 / 100',
    description:
      'Completed the Natural Language Processing (NLP) course offered by AWS: text processing, tokenization, text analysis, machine learning applications in language processing and machine translation.',
    skills: ['NLP', 'Machine Learning'],
  },
  {
    id: 'aws-generative-ai',
    title: 'Generative AI',
    provider: 'AWS',
    aggregate: '88.30 / 100',
    description:
      'Completed the Deep Learning course with a focus on Generative AI: neural networks, deep learning architectures, model training and optimization techniques, generative models and their real-world applications.',
    skills: ['Deep Learning', 'Machine Learning'],
  },
  {
    id: 'cisco-data-science-python',
    title: 'Data Science Essentials With Python',
    provider: 'Cisco',
    aggregate: '95 / 100',
    description:
      'Completed the Data Science with Python course offered by Cisco: Python programming, data collection, cleaning and preprocessing, exploratory data analysis and visualization, and the data science lifecycle.',
    skills: ['Data Science', 'Machine Learning', 'Python', 'Pandas', 'Matplotlib', 'NumPy'],
  },
]

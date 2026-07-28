export interface Certification {
  id: string
  title: string
  provider: string
  aggregate: string
  description: string
  skills: string[]
  hours: number
}

export const certifications: Certification[] = [
  {
    id: 'aws-ml',
    title: 'Machine Learning',
    provider: 'AWS Academy',
    aggregate: '90 / 100',
    description: 'Successfully completed the AWS Academy Graduate – Machine Learning Foundations program, gaining knowledge of core machine learning concepts, data preparation techniques, model development, evaluation methodologies, and AI applications.',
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
    hours: 20,
  },
  {
    id: 'aws-data-engineering',
    title: 'Data Engineering',
    provider: 'AWS Academy',
    aggregate: '90 / 100',
    description: 'Successfully completed the AWS Academy Graduate – Data Engineering program, acquiring knowledge of modern data engineering practices, data pipeline design, ETL processes, data storage solutions, and cloud-based data architectures.',
    skills: [
      'Big Data',
      'Data Engineering',
      'Data Pipelining',
      'Data Warehousing',
      'Data Processing',
      'Data Analytics',
      'Data Transformation',
      'ETL',
      'Data Architecture',
    ],
    hours: 40,
  },
]

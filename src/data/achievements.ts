export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
}

export const achievements: Achievement[] = [
  {
    id: 'nasdaq-project',
    title: 'AI Stock Prediction',
    description: 'Built an AI-powered stock prediction system integrating Random Forest and LSTM models with real-time market data.',
    icon: 'trending',
  },
  {
    id: 'mockmate-project',
    title: 'AI Interview Platform',
    description: 'Developed a comprehensive AI interview practice platform with face authentication, speech recognition, and NLP evaluation.',
    icon: 'users',
  },
  {
    id: 'smart-dropbox-project',
    title: 'Vision-Based Retail System',
    description: 'Created an AI-powered retail checkout system using YOLOv8 object detection with real-time product recognition.',
    icon: 'shopping',
  },
  {
    id: 'iot-traffic',
    title: 'IoT Traffic Management',
    description: 'Designed an intelligent traffic control system using Arduino, Raspberry Pi, and real-time sensor data.',
    icon: 'map',
  },
  {
    id: 'emotion-game',
    title: 'Emotion Recognition Game',
    description: 'Built an Android game combining CNN-based facial emotion recognition with interactive gameplay.',
    icon: 'smile',
  },
  {
    id: 'aws-certified',
    title: 'AWS Certifications',
    description: 'Earned AWS Certified Machine Learning Engineer - Associate and AWS Certified Data Engineer - Associate.',
    icon: 'award',
  },
]

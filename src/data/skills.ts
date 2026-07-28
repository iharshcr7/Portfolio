export interface Skill {
  name: string
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'JavaScript' },
      { name: 'SQL' },
      { name: 'C++' },
      { name: 'XML' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'React Native' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
      { name: 'Streamlit' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Flask' },
      { name: 'FastAPI' },
      { name: 'Node.js' },
      { name: 'REST APIs' },
      { name: 'JDBC' },
      { name: 'Java Swing' },
    ],
  },
  {
    title: 'AI / ML',
    skills: [
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
      { name: 'Computer Vision' },
      { name: 'NLP' },
      { name: 'Random Forest' },
      { name: 'LSTM' },
      { name: 'CNN' },
      { name: 'YOLO' },
      { name: 'OpenCV' },
      { name: 'DeepFace' },
      { name: 'FER' },
      { name: 'Whisper' },
      { name: 'Sentence Transformers' },
    ],
  },
  {
    title: 'Computer Vision',
    skills: [
      { name: 'OpenCV' },
      { name: 'YOLOv8' },
      { name: 'DeepFace' },
      { name: 'FER' },
      { name: 'Image Processing' },
      { name: 'Object Detection' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL' },
      { name: 'SQLite' },
      { name: 'MongoDB' },
      { name: 'Firebase' },
    ],
  },
  {
    title: 'Cloud',
    skills: [
      { name: 'AWS' },
      { name: 'Firebase' },
      { name: 'Hadoop HDFS' },
    ],
  },
  {
    title: 'Big Data',
    skills: [
      { name: 'Apache Spark' },
      { name: 'Hadoop HDFS' },
      { name: 'Data Analysis' },
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'Flask' },
      { name: 'FastAPI' },
      { name: 'React' },
      { name: 'Ionic React' },
      { name: 'TensorFlow / Keras' },
      { name: 'Apache POI' },
      { name: 'PDFBox' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Arduino UNO' },
      { name: 'Raspberry Pi' },
      { name: 'Android Studio' },
      { name: 'MIT App Inventor' },
      { name: 'GNU Octave' },
      { name: 'Serial Communication' },
    ],
  },
  {
    title: 'Soft Skills',
    skills: [
      { name: 'Problem Solving' },
      { name: 'Team Collaboration' },
      { name: 'Self-Learning' },
      { name: 'Technical Writing' },
      { name: 'Presentation' },
    ],
  },
]

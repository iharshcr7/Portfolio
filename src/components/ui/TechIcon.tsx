import type { ComponentType } from 'react'
import {
  SiAndroidstudio,
  SiApachehadoop,
  SiApachepdfbox,
  SiApachespark,
  SiArduino,
  SiCplusplus,
  SiCss,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGithub,
  SiGit,
  SiHtml5,
  SiIonic,
  SiJavascript,
  SiKeras,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOctave,
  SiOpencv,
  SiOpenjdk,
  SiPython,
  SiRaspberrypi,
  SiReact,
  SiSqlite,
  SiStreamlit,
  SiTensorflow,
  SiXml,
} from 'react-icons/si'
import {
  BookOpen,
  BrainCircuit,
  Cable,
  ChartLine,
  Code2,
  Database,
  Eye,
  FileText,
  Lightbulb,
  PenLine,
  Presentation,
  Users,
  Webhook,
  type LucideIcon,
} from 'lucide-react'

type BrandIcon = ComponentType<{ size?: number; color?: string; className?: string; 'aria-hidden'?: boolean | 'true' }>

interface BrandEntry {
  Icon: BrandIcon
  color: string
}

/**
 * Official brand marks from Simple Icons (react-icons) with colours adjusted
 * for the dark surface. Ordered: earlier entries win, so more specific names
 * ("javascript", "github") come before their substrings ("java", "git").
 */
const BRANDS: Array<[string, BrandEntry]> = [
  ['javascript', { Icon: SiJavascript, color: '#F7DF1E' }],
  ['java', { Icon: SiOpenjdk, color: '#F89820' }],
  ['ionic', { Icon: SiIonic, color: '#4E8CFF' }],
  ['react', { Icon: SiReact, color: '#61DAFB' }],
  ['html', { Icon: SiHtml5, color: '#E34F26' }],
  ['css', { Icon: SiCss, color: '#4A9BD1' }],
  ['streamlit', { Icon: SiStreamlit, color: '#FF4B4B' }],
  ['python', { Icon: SiPython, color: '#4B8BBE' }],
  ['c++', { Icon: SiCplusplus, color: '#6FA8DC' }],
  ['xml', { Icon: SiXml, color: '#B8A6D9' }],
  ['flask', { Icon: SiFlask, color: '#D6DEE8' }],
  ['fastapi', { Icon: SiFastapi, color: '#12A594' }],
  ['node', { Icon: SiNodedotjs, color: '#7CC46A' }],
  ['opencv', { Icon: SiOpencv, color: '#A78BFA' }],
  ['mysql', { Icon: SiMysql, color: '#6FA8D6' }],
  ['sqlite', { Icon: SiSqlite, color: '#8FC1D6' }],
  ['mongodb', { Icon: SiMongodb, color: '#47A248' }],
  ['firebase', { Icon: SiFirebase, color: '#FFCA28' }],
  ['hadoop', { Icon: SiApachehadoop, color: '#66CCFF' }],
  ['spark', { Icon: SiApachespark, color: '#F08A54' }],
  ['tensorflow', { Icon: SiTensorflow, color: '#FF6F00' }],
  ['keras', { Icon: SiKeras, color: '#E8553D' }],
  ['pdfbox', { Icon: SiApachepdfbox, color: '#D6DEE8' }],
  ['github', { Icon: SiGithub, color: '#F4F1FF' }],
  ['git', { Icon: SiGit, color: '#F05032' }],
  ['arduino', { Icon: SiArduino, color: '#12A5AD' }],
  ['raspberry', { Icon: SiRaspberrypi, color: '#D65A84' }],
  ['android studio', { Icon: SiAndroidstudio, color: '#3DDC84' }],
  ['octave', { Icon: SiOctave, color: '#9AA7F0' }],
]

/** Non-brand concepts get one consistent glyph from the same family. */
const GENERIC: Array<[string, LucideIcon]> = [
  ['computer vision', Eye],
  ['image processing', Eye],
  ['object detection', Eye],
  ['yolo', Eye],
  ['machine learning', BrainCircuit],
  ['deep learning', BrainCircuit],
  ['random forest', BrainCircuit],
  ['lstm', BrainCircuit],
  ['cnn', BrainCircuit],
  ['nlp', BrainCircuit],
  ['sentence transformers', BrainCircuit],
  ['whisper', BrainCircuit],
  ['deepface', BrainCircuit],
  ['fer', BrainCircuit],
  ['rest api', Webhook],
  ['jdbc', Database],
  ['java swing', Code2],
  ['apache poi', FileText],
  ['mit app inventor', Code2],
  ['serial communication', Cable],
  ['data analysis', ChartLine],
  ['problem solving', Lightbulb],
  ['team collaboration', Users],
  ['self-learning', BookOpen],
  ['technical writing', PenLine],
  ['presentation', Presentation],
]

export function TechIcon({ name }: { name: string }) {
  const key = name.toLowerCase()
  const brand = BRANDS.find(([match]) => key.includes(match))?.[1]
  if (brand) {
    return <brand.Icon size={13} color={brand.color} aria-hidden="true" className="shrink-0" />
  }
  const Generic = GENERIC.find(([match]) => key.includes(match))?.[1] ?? Code2
  return <Generic size={13} aria-hidden="true" className="shrink-0 text-primary/70" />
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Users, TrendingUp } from "lucide-react"
import Link from "next/link"
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"

interface StudentData {
  student_id: string
  name: string
  class: string
  comprehension: number
  attention: number
  focus: number
  retention: number
  assessment_score: number
  engagement_time: number
  learning_persona?: number
  persona_name?: string
}

interface AnalysisResults {
  cluster_analysis: Record<string, Record<string, number>>
  persona_mapping: Record<string, string>
}

const dummyStudentData: StudentData[] = [
  {
    student_id: "S001",
    name: "Alice Johnson",
    class: "10A",
    comprehension: 85,
    attention: 78,
    focus: 82,
    retention: 88,
    assessment_score: 84,
    engagement_time: 45,
    learning_persona: 0,
    persona_name: "High Performer",
  },
  {
    student_id: "S002",
    name: "Bob Smith",
    class: "10A",
    comprehension: 72,
    attention: 65,
    focus: 70,
    retention: 75,
    assessment_score: 71,
    engagement_time: 38,
    learning_persona: 1,
    persona_name: "Balanced Learner",
  },
  {
    student_id: "S003",
    name: "Carol Davis",
    class: "10B",
    comprehension: 90,
    attention: 85,
    focus: 88,
    retention: 92,
    assessment_score: 89,
    engagement_time: 52,
    learning_persona: 0,
    persona_name: "High Performer",
  },
  {
    student_id: "S004",
    name: "David Wilson",
    class: "10B",
    comprehension: 68,
    attention: 55,
    focus: 62,
    retention: 70,
    assessment_score: 65,
    engagement_time: 32,
    learning_persona: 3,
    persona_name: "Developing Learner",
  },
  {
    student_id: "S005",
    name: "Emma Brown",
    class: "10C",
    comprehension: 78,
    attention: 82,
    focus: 75,
    retention: 80,
    assessment_score: 79,
    engagement_time: 41,
    learning_persona: 2,
    persona_name: "Attention Seeker",
  },
  {
    student_id: "S006",
    name: "Frank Miller",
    class: "10C",
    comprehension: 82,
    attention: 75,
    focus: 78,
    retention: 85,
    assessment_score: 80,
    engagement_time: 43,
    learning_persona: 1,
    persona_name: "Balanced Learner",
  },
  {
    student_id: "S007",
    name: "Grace Lee",
    class: "10A",
    comprehension: 95,
    attention: 90,
    focus: 92,
    retention: 94,
    assessment_score: 93,
    engagement_time: 55,
    learning_persona: 0,
    persona_name: "High Performer",
  },
  {
    student_id: "S008",
    name: "Henry Taylor",
    class: "10B",
    comprehension: 65,
    attention: 58,
    focus: 60,
    retention: 68,
    assessment_score: 63,
    engagement_time: 30,
    learning_persona: 3,
    persona_name: "Developing Learner",
  },
  {
    student_id: "S009",
    name: "Ivy Chen",
    class: "10C",
    comprehension: 88,
    attention: 85,
    focus: 87,
    retention: 90,
    assessment_score: 88,
    engagement_time: 48,
    learning_persona: 0,
    persona_name: "High Performer",
  },
  {
    student_id: "S010",
    name: "Jack Anderson",
    class: "10A",
    comprehension: 75,
    attention: 88,
    focus: 72,
    retention: 78,
    assessment_score: 78,
    engagement_time: 44,
    learning_persona: 2,
    persona_name: "Attention Seeker",
  },
  {
    student_id: "S011",
    name: "Kate Rodriguez",
    class: "10B",
    comprehension: 80,
    attention: 77,
    focus: 79,
    retention: 83,
    assessment_score: 81,
    engagement_time: 46,
    learning_persona: 1,
    persona_name: "Balanced Learner",
  },
  {
    student_id: "S012",
    name: "Liam O'Connor",
    class: "10C",
    comprehension: 70,
    attention: 62,
    focus: 68,
    retention: 72,
    assessment_score: 69,
    engagement_time: 35,
    learning_persona: 3,
    persona_name: "Developing Learner",
  },
  {
    student_id: "S013",
    name: "Maya Patel",
    class: "10A",
    comprehension: 92,
    attention: 88,
    focus: 90,
    retention: 95,
    assessment_score: 91,
    engagement_time: 58,
    learning_persona: 0,
    persona_name: "High Performer",
  },
  {
    student_id: "S014",
    name: "Noah Kim",
    class: "10B",
    comprehension: 76,
    attention: 83,
    focus: 74,
    retention: 79,
    assessment_score: 77,
    engagement_time: 42,
    learning_persona: 2,
    persona_name: "Attention Seeker",
  },
  {
    student_id: "S015",
    name: "Olivia Thompson",
    class: "10C",
    comprehension: 84,
    attention: 79,
    focus: 81,
    retention: 86,
    assessment_score: 83,
    engagement_time: 47,
    learning_persona: 1,
    persona_name: "Balanced Learner",
  },
  {
    student_id: "S016",
    name: "Peter Zhang",
    class: "10A",
    comprehension: 67,
    attention: 54,
    focus: 59,
    retention: 66,
    assessment_score: 62,
    engagement_time: 29,
    learning_persona: 3,
    persona_name: "Developing Learner",
  },
  {
    student_id: "S017",
    name: "Quinn Foster",
    class: "10B",
    comprehension: 89,
    attention: 86,
    focus: 88,
    retention: 91,
    assessment_score: 89,
    engagement_time: 51,
    learning_persona: 0,
    persona_name: "High Performer",
  },
  {
    student_id: "S018",
    name: "Ruby Martinez",
    class: "10C",
    comprehension: 73,
    attention: 85,
    focus: 71,
    retention: 76,
    assessment_score: 76,
    engagement_time: 40,
    learning_persona: 2,
    persona_name: "Attention Seeker",
  },
  {
    student_id: "S019",
    name: "Sam Williams",
    class: "10A",
    comprehension: 81,
    attention: 76,
    focus: 78,
    retention: 84,
    assessment_score: 80,
    engagement_time: 45,
    learning_persona: 1,
    persona_name: "Balanced Learner",
  },
  {
    student_id: "S020",
    name: "Tara Singh",
    class: "10B",
    comprehension: 69,
    attention: 60,
    focus: 65,
    retention: 71,
    assessment_score: 66,
    engagement_time: 33,
    learning_persona: 3,
    persona_name: "Developing Learner",
  },
]

const dummyAnalysisResults: AnalysisResults = {
  cluster_analysis: {
    "0": {
      comprehension: 88.5,
      attention: 84.3,
      focus: 87.2,
      retention: 91.5,
      assessment_score: 88.8,
      engagement_time: 52.2,
    },
    "1": {
      comprehension: 79.8,
      attention: 74.3,
      focus: 77.0,
      retention: 82.0,
      assessment_score: 78.8,
      engagement_time: 43.0,
    },
    "2": {
      comprehension: 75.7,
      attention: 85.0,
      focus: 72.3,
      retention: 77.7,
      assessment_score: 77.7,
      engagement_time: 42.3,
    },
    "3": {
      comprehension: 67.8,
      attention: 57.4,
      focus: 62.8,
      retention: 69.2,
      assessment_score: 64.0,
      engagement_time: 31.0,
    },
  },
  persona_mapping: {
    "0": "High Performer",
    "1": "Balanced Learner",
    "2": "Attention Seeker",
    "3": "Developing Learner",
  },
}

export default function PersonasPage() {
  const [studentData, setStudentData] = useState<StudentData[]>(dummyStudentData)
  const [analysisResults, setAnalysisResults] = useState<AnalysisResults | null>(dummyAnalysisResults)
  const [loading, setLoading] = useState(false)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <Users className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse" />
          <p className="text-lg text-gray-600 dark:text-gray-300">Loading learning personas...</p>
        </div>
      </div>
    )
  }

  // Prepare persona data
  const personaData = Object.entries(analysisResults?.cluster_analysis || {}).map(([personaId, data]) => {
    const personaName = analysisResults?.persona_mapping[personaId] || `Persona ${personaId}`
    const studentsInPersona = studentData.filter((s) => s.learning_persona?.toString() === personaId)

    return {
      id: personaId,
      name: personaName,
      count: studentsInPersona.length,
      percentage: ((studentsInPersona.length / studentData.length) * 100).toFixed(1),
      comprehension: Number(data.comprehension?.toFixed(1) || 0),
      attention: Number(data.attention?.toFixed(1) || 0),
      focus: Number(data.focus?.toFixed(1) || 0),
      retention: Number(data.retention?.toFixed(1) || 0),
      assessment_score: Number(data.assessment_score?.toFixed(1) || 0),
      engagement_time: Number(data.engagement_time?.toFixed(1) || 0),
      students: studentsInPersona,
    }
  })

  // Sort by assessment score for better presentation
  personaData.sort((a, b) => b.assessment_score - a.assessment_score)

  const getPersonaColor = (personaName: string) => {
    switch (personaName) {
      case "High Performer":
        return {
          bg: "bg-green-100 dark:bg-green-900/20",
          border: "border-green-500",
          text: "text-green-700 dark:text-green-300",
          badge: "bg-green-500",
        }
      case "Balanced Learner":
        return {
          bg: "bg-blue-100 dark:bg-blue-900/20",
          border: "border-blue-500",
          text: "text-blue-700 dark:text-blue-300",
          badge: "bg-blue-500",
        }
      case "Attention Seeker":
        return {
          bg: "bg-yellow-100 dark:bg-yellow-900/20",
          border: "border-yellow-500",
          text: "text-yellow-700 dark:text-yellow-300",
          badge: "bg-yellow-500",
        }
      case "Developing Learner":
        return {
          bg: "bg-red-100 dark:bg-red-900/20",
          border: "border-red-500",
          text: "text-red-700 dark:text-red-300",
          badge: "bg-red-500",
        }
      default:
        return {
          bg: "bg-gray-100 dark:bg-gray-900/20",
          border: "border-gray-500",
          text: "text-gray-700 dark:text-gray-300",
          badge: "bg-gray-500",
        }
    }
  }

  const getPersonaDescription = (personaName: string, data: any) => {
    switch (personaName) {
      case "High Performer":
        return "Students with excellent cognitive skills across all areas and consistently high assessment scores."
      case "Balanced Learner":
        return "Well-rounded students with moderate to good performance in all cognitive skill areas."
      case "Attention Seeker":
        return "Students who may struggle with sustained attention but show potential in other cognitive areas."
      case "Developing Learner":
        return "Students who would benefit from additional support to develop their cognitive skills."
      default:
        return "A distinct group of learners with unique cognitive skill patterns."
    }
  }

  // Prepare comparison chart data
  const comparisonData = personaData.map((persona) => ({
    name: persona.name.replace(" ", "\n"),
    comprehension: persona.comprehension,
    attention: persona.attention,
    focus: persona.focus,
    retention: persona.retention,
    score: persona.assessment_score,
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Learning Personas</h1>
            <p className="text-gray-600 dark:text-gray-300">
              Discover distinct learning behavior patterns identified through machine learning clustering
            </p>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {personaData.map((persona) => {
            const colors = getPersonaColor(persona.name)
            return (
              <Card key={persona.id} className={`${colors.bg} ${colors.border} border-l-4`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge className={`${colors.badge} text-white`}>{persona.name}</Badge>
                  </div>
                  <div className="text-2xl font-bold">{persona.count}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{persona.percentage}% of students</div>
                </CardHeader>
              </Card>
            )
          })}
        </div>

        {/* Comparison Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Persona Comparison
            </CardTitle>
            <CardDescription>Average cognitive skills and assessment scores by learning persona</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="comprehension" fill="#3b82f6" name="Comprehension" />
                <Bar dataKey="attention" fill="#10b981" name="Attention" />
                <Bar dataKey="focus" fill="#8b5cf6" name="Focus" />
                <Bar dataKey="retention" fill="#f59e0b" name="Retention" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Detailed Persona Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {personaData.map((persona) => {
            const colors = getPersonaColor(persona.name)
            const radarData = [
              { skill: "Comprehension", value: persona.comprehension, fullMark: 100 },
              { skill: "Attention", value: persona.attention, fullMark: 100 },
              { skill: "Focus", value: persona.focus, fullMark: 100 },
              { skill: "Retention", value: persona.retention, fullMark: 100 },
            ]

            return (
              <Card key={persona.id} className={`${colors.bg} ${colors.border} border-l-4`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className={`text-xl ${colors.text}`}>{persona.name}</CardTitle>
                    <Badge className={`${colors.badge} text-white`}>
                      {persona.count} students ({persona.percentage}%)
                    </Badge>
                  </div>
                  <CardDescription>{getPersonaDescription(persona.name, persona)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">{persona.assessment_score}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Avg Assessment Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {persona.engagement_time.toFixed(0)}m
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Avg Engagement Time</div>
                    </div>
                  </div>

                  {/* Radar Chart */}
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="skill" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} />
                        <Radar name="Skills" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Skill Breakdown */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900 dark:text-white">Cognitive Skills Breakdown</h4>
                    {[
                      { name: "Comprehension", value: persona.comprehension },
                      { name: "Attention", value: persona.attention },
                      { name: "Focus", value: persona.focus },
                      { name: "Retention", value: persona.retention },
                    ].map((skill) => (
                      <div key={skill.name} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{skill.name}</span>
                          <span className="font-medium">{skill.value}/100</span>
                        </div>
                        <Progress value={skill.value} className="h-2" />
                      </div>
                    ))}
                  </div>

                  {/* Sample Students */}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Sample Students</h4>
                    <div className="space-y-1">
                      {persona.students.slice(0, 3).map((student) => (
                        <div key={student.student_id} className="text-sm text-gray-600 dark:text-gray-400">
                          {student.name} ({student.class}) - Score: {student.assessment_score.toFixed(1)}
                        </div>
                      ))}
                      {persona.students.length > 3 && (
                        <div className="text-sm text-gray-500 dark:text-gray-500">
                          +{persona.students.length - 3} more students
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

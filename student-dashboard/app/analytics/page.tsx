"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { Brain, ArrowLeft } from "lucide-react"
import Link from "next/link"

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
  correlation_matrix: Record<string, Record<string, number>>
  feature_importance: Array<{ feature: string; importance: number }>
  model_performance: {
    random_forest: { mse: number; r2: number }
    linear_regression: { mse: number; r2: number }
  }
  cluster_analysis: Record<string, Record<string, number>>
  persona_mapping: Record<string, string>
  insights: string[]
  class_performance: Record<string, number>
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
]

const dummyAnalysisResults: AnalysisResults = {
  correlation_matrix: {
    comprehension: { attention: 0.72, focus: 0.68, retention: 0.85, assessment_score: 0.89 },
    attention: { comprehension: 0.72, focus: 0.78, retention: 0.65, assessment_score: 0.74 },
    focus: { comprehension: 0.68, attention: 0.78, retention: 0.71, assessment_score: 0.76 },
    retention: { comprehension: 0.85, attention: 0.65, focus: 0.71, assessment_score: 0.82 },
  },
  feature_importance: [
    { feature: "comprehension", importance: 0.35 },
    { feature: "retention", importance: 0.28 },
    { feature: "focus", importance: 0.22 },
    { feature: "attention", importance: 0.15 },
  ],
  model_performance: {
    random_forest: { mse: 12.5, r2: 0.87 },
    linear_regression: { mse: 18.3, r2: 0.79 },
  },
  cluster_analysis: {
    "0": { comprehension: 88.5, attention: 84.3, focus: 87.2, retention: 91.5, assessment_score: 88.8 },
    "1": { comprehension: 76.0, attention: 70.0, focus: 74.0, retention: 80.0, assessment_score: 75.5 },
    "2": { comprehension: 81.5, attention: 85.0, focus: 73.5, retention: 79.0, assessment_score: 78.5 },
    "3": { comprehension: 66.5, attention: 56.5, focus: 61.0, retention: 69.0, assessment_score: 64.0 },
  },
  persona_mapping: {
    "0": "High Performer",
    "1": "Balanced Learner",
    "2": "Attention Seeker",
    "3": "Developing Learner",
  },
  insights: [
    "Comprehension shows the strongest correlation with assessment scores (0.89)",
    "High Performers excel across all cognitive dimensions",
    "Attention Seekers have high attention but lower focus scores",
    "Developing Learners benefit most from retention-focused interventions",
  ],
  class_performance: {
    "10A": 78.5,
    "10B": 74.2,
    "10C": 81.8,
  },
}

export default function AnalyticsPage() {
  const [studentData, setStudentData] = useState<StudentData[]>(dummyStudentData)
  const [analysisResults, setAnalysisResults] = useState<AnalysisResults | null>(dummyAnalysisResults)
  const [loading, setLoading] = useState(false)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <Brain className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse" />
          <p className="text-lg text-gray-600 dark:text-gray-300">Loading analytics data...</p>
        </div>
      </div>
    )
  }

  // Prepare data for visualizations
  const skillsData = [
    { skill: "Comprehension", average: studentData.reduce((sum, s) => sum + s.comprehension, 0) / studentData.length },
    { skill: "Attention", average: studentData.reduce((sum, s) => sum + s.attention, 0) / studentData.length },
    { skill: "Focus", average: studentData.reduce((sum, s) => sum + s.focus, 0) / studentData.length },
    { skill: "Retention", average: studentData.reduce((sum, s) => sum + s.retention, 0) / studentData.length },
  ]

  const scatterData = studentData.map((student) => ({
    attention: student.attention,
    assessment_score: student.assessment_score,
    name: student.name,
    persona: student.persona_name || "Unknown",
  }))

  const classPerformanceData = Object.entries(analysisResults?.class_performance || {}).map(([className, score]) => ({
    class: className,
    score: Number(score.toFixed(1)),
  }))

  const personaData = Object.entries(analysisResults?.cluster_analysis || {}).map(([persona, data]) => ({
    persona: analysisResults?.persona_mapping[persona] || `Persona ${persona}`,
    comprehension: Number(data.comprehension?.toFixed(1) || 0),
    attention: Number(data.attention?.toFixed(1) || 0),
    focus: Number(data.focus?.toFixed(1) || 0),
    retention: Number(data.retention?.toFixed(1) || 0),
    assessment_score: Number(data.assessment_score?.toFixed(1) || 0),
  }))

  // Sample student for radar chart
  const sampleStudent = studentData[0] || {}
  const radarData = [
    { skill: "Comprehension", value: sampleStudent.comprehension || 0, fullMark: 100 },
    { skill: "Attention", value: sampleStudent.attention || 0, fullMark: 100 },
    { skill: "Focus", value: sampleStudent.focus || 0, fullMark: 100 },
    { skill: "Retention", value: sampleStudent.retention || 0, fullMark: 100 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Performance Analytics</h1>
            <p className="text-gray-600 dark:text-gray-300">
              Explore cognitive skills and academic performance relationships
            </p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Model Accuracy</CardTitle>
              <div className="text-2xl font-bold text-green-600">
                {((analysisResults?.model_performance.random_forest.r2 || 0) * 100).toFixed(1)}%
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Avg Assessment Score
              </CardTitle>
              <div className="text-2xl font-bold text-blue-600">
                {(studentData.reduce((sum, s) => sum + s.assessment_score, 0) / studentData.length).toFixed(1)}
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Top Predictor</CardTitle>
              <div className="text-2xl font-bold text-purple-600">
                {analysisResults?.feature_importance[0]?.feature.charAt(0).toUpperCase() +
                  analysisResults?.feature_importance[0]?.feature.slice(1) || "N/A"}
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Learning Personas</CardTitle>
              <div className="text-2xl font-bold text-orange-600">
                {Object.keys(analysisResults?.persona_mapping || {}).length}
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Charts */}
        <Tabs defaultValue="skills" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="skills">Cognitive Skills</TabsTrigger>
            <TabsTrigger value="performance">Performance Analysis</TabsTrigger>
            <TabsTrigger value="personas">Learning Personas</TabsTrigger>
            <TabsTrigger value="classes">Class Comparison</TabsTrigger>
          </TabsList>

          <TabsContent value="skills" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Average Cognitive Skills</CardTitle>
                  <CardDescription>Mean scores across all students</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={skillsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="skill" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Bar dataKey="average" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Student Profile Example</CardTitle>
                  <CardDescription>{sampleStudent.name || "Sample Student"} - Cognitive Skills Radar</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="skill" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} />
                      <Radar name="Skills" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Attention vs Assessment Score</CardTitle>
                <CardDescription>Relationship between attention levels and academic performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ScatterChart data={scatterData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="attention" name="Attention" />
                    <YAxis dataKey="assessment_score" name="Assessment Score" />
                    <Tooltip
                      cursor={{ strokeDasharray: "3 3" }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload
                          return (
                            <div className="bg-white dark:bg-gray-800 p-3 border rounded shadow">
                              <p className="font-medium">{data.name}</p>
                              <p>Attention: {data.attention}</p>
                              <p>Score: {data.assessment_score}</p>
                              <p>Persona: {data.persona}</p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Scatter dataKey="assessment_score" fill="#10b981" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="personas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Learning Personas Comparison</CardTitle>
                <CardDescription>Average cognitive skills and performance by learning persona</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={personaData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="persona" angle={-45} textAnchor="end" height={80} />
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
          </TabsContent>

          <TabsContent value="classes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Class Performance Comparison</CardTitle>
                <CardDescription>Average assessment scores by class</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={classPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="class" />
                    <YAxis domain={[60, 80]} />
                    <Tooltip />
                    <Bar dataKey="score" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Feature Importance */}
        {analysisResults?.feature_importance && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Feature Importance for Assessment Score Prediction</CardTitle>
              <CardDescription>Which cognitive skills are most predictive of academic performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analysisResults.feature_importance.map((item, index) => (
                  <div key={item.feature} className="flex items-center gap-4">
                    <div className="w-24 text-sm font-medium capitalize">{item.feature}</div>
                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${item.importance * 100}%` }}
                      />
                    </div>
                    <div className="w-16 text-sm text-gray-600 dark:text-gray-400">
                      {(item.importance * 100).toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

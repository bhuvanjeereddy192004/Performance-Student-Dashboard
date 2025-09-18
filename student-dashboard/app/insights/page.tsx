"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Lightbulb, TrendingUp, Target, Brain, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"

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

export default function InsightsPage() {
  const [analysisResults, setAnalysisResults] = useState<AnalysisResults | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch("/analysis_results.json")
        const analysis = await response.json()
        setAnalysisResults(analysis)
      } catch (error) {
        console.error("Error loading analysis results:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <Lightbulb className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse" />
          <p className="text-lg text-gray-600 dark:text-gray-300">Loading insights...</p>
        </div>
      </div>
    )
  }

  const modelAccuracy = ((analysisResults?.model_performance.random_forest.r2 || 0) * 100).toFixed(1)
  const topFeature = analysisResults?.feature_importance[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">ML Insights & Findings</h1>
            <p className="text-gray-600 dark:text-gray-300">
              Key discoveries from machine learning analysis and predictive modeling
            </p>
          </div>
        </div>

        {/* Model Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <CardTitle className="text-lg">Model Accuracy</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600 mb-2">{modelAccuracy}%</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Random Forest model explains {modelAccuracy}% of variance in assessment scores
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-lg">Top Predictor</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 mb-2 capitalize">{topFeature?.feature || "N/A"}</div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {((topFeature?.importance || 0) * 100).toFixed(1)}% importance in predicting academic success
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-purple-600" />
                <CardTitle className="text-lg">Learning Personas</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {Object.keys(analysisResults?.persona_mapping || {}).length}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Distinct learning behavior patterns identified through clustering
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Insights */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-600" />
              Key Findings
            </CardTitle>
            <CardDescription>Data-driven insights from the analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analysisResults?.insights.map((insight, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">{insight}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Feature Importance Analysis */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Cognitive Skills Impact Analysis
            </CardTitle>
            <CardDescription>How each cognitive skill contributes to academic performance prediction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {analysisResults?.feature_importance.map((item, index) => (
                <div key={item.feature} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={index === 0 ? "default" : "secondary"}
                        className="w-8 h-8 rounded-full p-0 flex items-center justify-center"
                      >
                        {index + 1}
                      </Badge>
                      <span className="font-medium capitalize text-lg">{item.feature}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {(item.importance * 100).toFixed(1)}%
                    </span>
                  </div>
                  <Progress value={item.importance * 100} className="h-3" />
                  <p className="text-sm text-gray-600 dark:text-gray-400 ml-11">
                    {getFeatureDescription(item.feature, item.importance)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              Educational Recommendations
            </CardTitle>
            <CardDescription>Actionable insights for improving student outcomes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">For Educators</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Focus on developing <strong>{topFeature?.feature}</strong> skills as they have the highest impact
                      on academic performance
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Implement differentiated instruction strategies for the 4 distinct learning personas identified
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Monitor engagement time as it correlates with attention and focus levels
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">For Students</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Work on improving comprehension skills through active reading and note-taking strategies
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Practice attention and focus exercises to improve sustained learning engagement
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Use spaced repetition and retrieval practice to enhance retention abilities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function getFeatureDescription(feature: string, importance: number): string {
  const descriptions: Record<string, string> = {
    comprehension: "Strong reading comprehension skills are fundamental to academic success across all subjects",
    attention: "The ability to maintain focus during learning activities directly impacts information processing",
    focus: "Sustained concentration enables deeper learning and better retention of complex concepts",
    retention: "Memory retention skills determine how well students can recall and apply learned information",
    engagement_time: "Active learning time correlates with skill development and academic achievement",
  }

  const impactLevel = importance > 0.25 ? "critical" : importance > 0.2 ? "significant" : "moderate"
  const baseDescription = descriptions[feature] || "This cognitive skill contributes to overall academic performance"

  return `${baseDescription}. Has ${impactLevel} impact on assessment scores.`
}

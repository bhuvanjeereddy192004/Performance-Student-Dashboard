import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Users, TrendingUp, Target } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Cognitive Skills Dashboard</h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Analyze student performance through cognitive skills assessment and machine learning insights
          </p>
          <Badge variant="secondary" className="mt-4">
            Educational Analytics Platform
          </Badge>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardHeader className="pb-3">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-2xl">150</CardTitle>
              <CardDescription>Total Students</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader className="pb-3">
              <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <CardTitle className="text-2xl">73.2</CardTitle>
              <CardDescription>Avg Assessment Score</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader className="pb-3">
              <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <CardTitle className="text-2xl">4</CardTitle>
              <CardDescription>Learning Personas</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader className="pb-3">
              <Brain className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <CardTitle className="text-2xl">85%</CardTitle>
              <CardDescription>Model Accuracy</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Main Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                Performance Analytics
              </CardTitle>
              <CardDescription>Explore correlations between cognitive skills and academic performance</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Interactive charts showing relationships between comprehension, attention, focus, retention, and
                assessment scores across different student groups.
              </p>
              <Link
                href="/analytics"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
              >
                View Analytics →
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Student Profiles
              </CardTitle>
              <CardDescription>Browse and search through detailed student performance data</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Searchable and sortable table with individual student metrics, learning personas, and performance
                indicators.
              </p>
              <Link
                href="/students"
                className="inline-flex items-center text-green-600 hover:text-green-800 font-medium"
              >
                Browse Students →
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-600" />
                Learning Personas
              </CardTitle>
              <CardDescription>Discover student clusters and learning behavior patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Machine learning-powered clustering reveals four distinct learning personas with unique cognitive skill
                profiles.
              </p>
              <Link
                href="/personas"
                className="inline-flex items-center text-purple-600 hover:text-purple-800 font-medium"
              >
                Explore Personas →
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-orange-600" />
                ML Insights
              </CardTitle>
              <CardDescription>Key findings from predictive modeling and data analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Discover which cognitive skills are most predictive of academic success and actionable insights for
                educational improvement.
              </p>
              <Link
                href="/insights"
                className="inline-flex items-center text-orange-600 hover:text-orange-800 font-medium"
              >
                View Insights →
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 dark:text-gray-400">
          <p>Built with Next.js, Machine Learning, and Educational Data Analytics</p>
        </div>
      </div>
    </div>
  )
}

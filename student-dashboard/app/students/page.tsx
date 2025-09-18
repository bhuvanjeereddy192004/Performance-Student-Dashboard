"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Search, ArrowUpDown, Users } from "lucide-react"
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

type SortField = keyof StudentData
type SortDirection = "asc" | "desc"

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

export default function StudentsPage() {
  const [studentData, setStudentData] = useState<StudentData[]>(dummyStudentData)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [classFilter, setClassFilter] = useState<string>("all")
  const [personaFilter, setPersonaFilter] = useState<string>("all")
  const [sortField, setSortField] = useState<SortField>("assessment_score")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")

  const filteredAndSortedStudents = useMemo(() => {
    const filtered = studentData.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.student_id.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesClass = classFilter === "all" || student.class === classFilter
      const matchesPersona = personaFilter === "all" || student.persona_name === personaFilter

      return matchesSearch && matchesClass && matchesPersona
    })

    filtered.sort((a, b) => {
      const aValue = a[sortField]
      const bValue = b[sortField]

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue
      }

      return 0
    })

    return filtered
  }, [studentData, searchTerm, classFilter, personaFilter, sortField, sortDirection])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("desc")
    }
  }

  const getPersonaBadgeColor = (persona: string) => {
    switch (persona) {
      case "High Performer":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Balanced Learner":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "Attention Seeker":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "Developing Learner":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600 font-semibold"
    if (score >= 75) return "text-blue-600 font-semibold"
    if (score >= 65) return "text-yellow-600 font-semibold"
    return "text-red-600 font-semibold"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <Users className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse" />
          <p className="text-lg text-gray-600 dark:text-gray-300">Loading student data...</p>
        </div>
      </div>
    )
  }

  const uniqueClasses = [...new Set(studentData.map((s) => s.class))].sort()
  const uniquePersonas = [...new Set(studentData.map((s) => s.persona_name).filter(Boolean))].sort()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Student Profiles</h1>
            <p className="text-gray-600 dark:text-gray-300">Browse and analyze individual student performance data</p>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Search & Filter Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  {uniqueClasses.map((className) => (
                    <SelectItem key={className} value={className}>
                      {className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={personaFilter} onValueChange={setPersonaFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by persona" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Personas</SelectItem>
                  {uniquePersonas.map((persona) => (
                    <SelectItem key={persona} value={persona}>
                      {persona}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                Showing {filteredAndSortedStudents.length} of {studentData.length} students
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <CardTitle>Student Performance Data</CardTitle>
            <CardDescription>Click column headers to sort</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <Button variant="ghost" onClick={() => handleSort("name")} className="h-auto p-0 font-semibold">
                        Name <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("student_id")}
                        className="h-auto p-0 font-semibold"
                      >
                        ID <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button variant="ghost" onClick={() => handleSort("class")} className="h-auto p-0 font-semibold">
                        Class <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("assessment_score")}
                        className="h-auto p-0 font-semibold"
                      >
                        Score <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("comprehension")}
                        className="h-auto p-0 font-semibold"
                      >
                        Comprehension <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("attention")}
                        className="h-auto p-0 font-semibold"
                      >
                        Attention <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button variant="ghost" onClick={() => handleSort("focus")} className="h-auto p-0 font-semibold">
                        Focus <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("retention")}
                        className="h-auto p-0 font-semibold"
                      >
                        Retention <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("engagement_time")}
                        className="h-auto p-0 font-semibold"
                      >
                        Engagement <ArrowUpDown className="ml-1 h-3 w-3" />
                      </Button>
                    </TableHead>
                    <TableHead>Learning Persona</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAndSortedStudents.map((student) => (
                    <TableRow key={student.student_id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell className="text-sm text-gray-600 dark:text-gray-400">{student.student_id}</TableCell>
                      <TableCell>{student.class}</TableCell>
                      <TableCell className={getScoreColor(student.assessment_score)}>
                        {student.assessment_score.toFixed(1)}
                      </TableCell>
                      <TableCell>{student.comprehension.toFixed(1)}</TableCell>
                      <TableCell>{student.attention.toFixed(1)}</TableCell>
                      <TableCell>{student.focus.toFixed(1)}</TableCell>
                      <TableCell>{student.retention.toFixed(1)}</TableCell>
                      <TableCell>{student.engagement_time.toFixed(0)}m</TableCell>
                      <TableCell>
                        {student.persona_name && (
                          <Badge className={getPersonaBadgeColor(student.persona_name)}>{student.persona_name}</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

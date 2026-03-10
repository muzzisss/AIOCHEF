"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { courses } from "@/data/courses";

const levels = ["All", "beginner", "intermediate", "advanced", "professional"];

export default function AcademyPage() {
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);
  const [expandedLesson, setExpandedLesson] = useState<string | null>(null);
  const [showQuiz, setShowQuiz] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});

  const filtered = selectedLevel === "All" ? courses : courses.filter(c => c.level === selectedLevel);

  const levelColors: Record<string, string> = {
    beginner: "bg-green-50 text-green-700 border-green-200",
    intermediate: "bg-blue-50 text-blue-700 border-blue-200",
    advanced: "bg-purple-50 text-purple-700 border-purple-200",
    professional: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-16">
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-display font-bold mb-4">Culinary Academy</h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-4">
              {courses.length} structured courses from kitchen basics to Michelin-level techniques.
              Learn at your own pace with lessons, quizzes, and practice recipes.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-8">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all capitalize ${
                    selectedLevel === level
                      ? "bg-white text-purple-700 shadow-md"
                      : "bg-white/20 text-white hover:bg-white/30"
                  }`}
                >
                  {level === "All" ? "All Levels" : level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            {filtered.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setExpandedCourse(expandedCourse === course.id ? null : course.id)}
                  className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold capitalize border ${levelColors[course.level]}`}>
                          {course.level}
                        </span>
                        <span className="text-xs text-gray-500">{course.duration}</span>
                        <span className="text-xs text-gray-500">{course.lessons.length} lessons</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{course.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{course.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {course.skills.map((skill) => (
                          <span key={skill} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{skill}</span>
                        ))}
                      </div>
                    </div>
                    <span className="text-gray-400 text-2xl flex-shrink-0">{expandedCourse === course.id ? "−" : "+"}</span>
                  </div>
                </button>

                {expandedCourse === course.id && (
                  <div className="border-t border-gray-100">
                    {course.lessons.map((lesson, lessonIndex) => (
                      <div key={lesson.id} className="border-b border-gray-50 last:border-0">
                        <button
                          onClick={() => setExpandedLesson(expandedLesson === lesson.id ? null : lesson.id)}
                          className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors flex items-center gap-3"
                        >
                          <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                            {lessonIndex + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{lesson.title}</h4>
                            <p className="text-sm text-gray-500">{lesson.keyPoints.length} key points • {lesson.quiz.length} quiz questions</p>
                          </div>
                          <span className="text-gray-400">{expandedLesson === lesson.id ? "−" : "+"}</span>
                        </button>

                        {expandedLesson === lesson.id && (
                          <div className="px-6 pb-6 space-y-4">
                            <div className="ml-11">
                              <p className="text-gray-700 leading-relaxed mb-4">{lesson.content}</p>

                              <div className="bg-purple-50 rounded-xl p-4 mb-4">
                                <h5 className="font-semibold text-gray-900 mb-2">Key Points</h5>
                                <ul className="space-y-2">
                                  {lesson.keyPoints.map((point, i) => (
                                    <li key={i} className="text-sm text-gray-700 flex gap-2">
                                      <span className="text-purple-500 font-bold">•</span> {point}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="bg-orange-50 rounded-xl p-4 mb-4">
                                <h5 className="font-semibold text-gray-900 mb-2">Practice Recipes</h5>
                                <div className="flex flex-wrap gap-2">
                                  {lesson.practiceRecipes.map((recipe) => (
                                    <Link key={recipe} href="/recipes" className="text-sm px-3 py-1 bg-white text-orange-700 rounded-full hover:bg-orange-100 transition-colors">
                                      {recipe}
                                    </Link>
                                  ))}
                                </div>
                              </div>

                              {/* Quiz Section */}
                              <div className="bg-blue-50 rounded-xl p-4">
                                <div className="flex items-center justify-between mb-3">
                                  <h5 className="font-semibold text-gray-900">Quiz</h5>
                                  <button
                                    onClick={() => setShowQuiz(showQuiz === lesson.id ? null : lesson.id)}
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                                  >
                                    {showQuiz === lesson.id ? "Hide Quiz" : "Take Quiz"}
                                  </button>
                                </div>

                                {showQuiz === lesson.id && (
                                  <div className="space-y-4">
                                    {lesson.quiz.map((q, qi) => {
                                      const qKey = `${lesson.id}-${qi}`;
                                      const isSubmitted = quizSubmitted[qKey];
                                      const selectedAnswer = quizAnswers[qKey];
                                      const isCorrect = selectedAnswer === q.correctAnswer;

                                      return (
                                        <div key={qi} className="bg-white rounded-lg p-4">
                                          <p className="font-medium text-gray-900 mb-3">{qi + 1}. {q.question}</p>
                                          <div className="space-y-2">
                                            {q.options.map((option, oi) => (
                                              <button
                                                key={oi}
                                                onClick={() => {
                                                  if (!isSubmitted) {
                                                    setQuizAnswers({ ...quizAnswers, [qKey]: oi });
                                                  }
                                                }}
                                                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                                                  isSubmitted
                                                    ? oi === q.correctAnswer
                                                      ? "bg-green-100 text-green-800 border border-green-300"
                                                      : oi === selectedAnswer
                                                        ? "bg-red-100 text-red-800 border border-red-300"
                                                        : "bg-gray-50 text-gray-500"
                                                    : selectedAnswer === oi
                                                      ? "bg-blue-100 text-blue-800 border border-blue-300"
                                                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                                                }`}
                                              >
                                                {option}
                                              </button>
                                            ))}
                                          </div>
                                          {!isSubmitted && selectedAnswer !== undefined && (
                                            <button
                                              onClick={() => setQuizSubmitted({ ...quizSubmitted, [qKey]: true })}
                                              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                                            >
                                              Submit Answer
                                            </button>
                                          )}
                                          {isSubmitted && (
                                            <div className={`mt-3 p-3 rounded-lg text-sm ${isCorrect ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
                                              <strong>{isCorrect ? "Correct!" : "Incorrect."}</strong> {q.explanation}
                                            </div>
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

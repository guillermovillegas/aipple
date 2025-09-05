import { supabase, supabaseAdmin } from './supabase'

// Demo data for Virtual Avatar Educator
export const demoLessonPlans = [
  {
    title: "Introduction to Fractions",
    subject: "Mathematics",
    grade_level: "3rd Grade",
    duration_minutes: 45,
    learning_objectives: [
      "Understand what fractions represent",
      "Identify numerator and denominator",
      "Compare fractions with same denominators",
      "Represent fractions visually"
    ],
    materials_needed: [
      "Fraction circles",
      "Number lines",
      "Colored pencils",
      "Whiteboard"
    ],
    content_outline: {
      introduction: {
        hook: "Pizza Party Problem",
        duration: 10,
        activities: ["Real-world fraction examples", "Group discussion"]
      },
      main_lesson: {
        duration: 25,
        activities: [
          "Fraction circle demonstrations",
          "Interactive number line activities",
          "Visual fraction representations"
        ]
      },
      assessment: {
        duration: 10,
        activities: ["Exit ticket quiz", "Fraction drawing activity"]
      }
    },
    assessment_criteria: [
      "Correctly identifies fraction parts",
      "Creates accurate visual representations",
      "Compares fractions appropriately"
    ],
    differentiation_strategies: {
      advanced: ["Challenge with mixed numbers", "Create fraction word problems"],
      struggling: ["Use physical manipulatives", "Provide fraction templates"],
      ell: ["Visual aids and demonstrations", "Simplified vocabulary"]
    }
  },
  {
    title: "Photosynthesis and Plant Life",
    subject: "Science",
    grade_level: "4th Grade",
    duration_minutes: 60,
    learning_objectives: [
      "Explain the process of photosynthesis",
      "Identify the requirements for photosynthesis",
      "Understand the importance of plants in ecosystems",
      "Design experiments to test plant growth factors"
    ],
    materials_needed: [
      "Plant specimens",
      "Microscope",
      "Growth charts",
      "Experiment materials"
    ],
    content_outline: {
      introduction: {
        hook: "Mystery Plant Investigation",
        duration: 15,
        activities: ["Plant observation stations", "Question generation"]
      },
      main_lesson: {
        duration: 30,
        activities: [
          "Photosynthesis simulation",
          "Plant part identification",
          "Energy flow diagrams"
        ]
      },
      hands_on: {
        duration: 15,
        activities: ["Design plant experiments", "Data collection setup"]
      }
    },
    assessment_criteria: [
      "Accurately describes photosynthesis process",
      "Identifies key requirements",
      "Creates logical experimental designs"
    ],
    differentiation_strategies: {
      advanced: ["Research advanced plant adaptations", "Design controlled experiments"],
      struggling: ["Use visual aids and models", "Pair with advanced peers"],
      ell: ["Picture dictionaries", "Simplified lab procedures"]
    }
  }
]

export const demoQuizzes = [
  {
    title: "Fractions Fundamentals Quiz",
    description: "Test your understanding of basic fraction concepts",
    questions: [
      {
        type: "multiple_choice",
        question: "What does the numerator in a fraction represent?",
        options: ["The total number of parts", "The number of parts we have", "The size of each part", "The denominator"],
        correctAnswer: 1,
        explanation: "The numerator tells us how many parts we have out of the total.",
        difficulty: "easy"
      },
      {
        type: "fraction_visual",
        question: "Which visual represents 3/4?",
        options: ["Three out of four equal parts shaded", "Four out of three parts shaded", "Three quarters shaded", "Four thirds shaded"],
        correctAnswer: 0,
        explanation: "3/4 means 3 parts out of 4 equal parts are shaded.",
        difficulty: "medium"
      },
      {
        type: "comparison",
        question: "Which fraction is larger: 2/3 or 3/4?",
        options: ["2/3 is larger", "3/4 is larger", "They are equal", "Cannot determine"],
        correctAnswer: 1,
        explanation: "3/4 = 0.75 and 2/3 ≈ 0.67, so 3/4 is larger.",
        difficulty: "medium"
      },
      {
        type: "word_problem",
        question: "Sarah ate 2/5 of a pizza. What fraction of the pizza is left?",
        options: ["2/5", "3/5", "1/5", "4/5"],
        correctAnswer: 1,
        explanation: "If Sarah ate 2/5, then 3/5 of the pizza remains (5/5 - 2/5 = 3/5).",
        difficulty: "hard"
      }
    ],
    time_limit_minutes: 15,
    passing_score: 0.7,
    difficulty_level: "medium"
  },
  {
    title: "Photosynthesis Challenge",
    description: "Demonstrate your knowledge of how plants make food",
    questions: [
      {
        type: "multiple_choice",
        question: "What gas do plants take in during photosynthesis?",
        options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
        correctAnswer: 1,
        explanation: "Plants use carbon dioxide from the air during photosynthesis.",
        difficulty: "easy"
      },
      {
        type: "process_steps",
        question: "Put the steps of photosynthesis in the correct order:",
        options: [
          "Plants use energy from sunlight",
          "Plants take in carbon dioxide",
          "Plants produce glucose and oxygen",
          "Plants absorb water through roots"
        ],
        correctOrder: [1, 3, 0, 2],
        explanation: "The correct sequence is: absorb water, take in CO2, use sunlight, produce glucose and oxygen.",
        difficulty: "medium"
      },
      {
        type: "experiment_design",
        question: "You want to test if plants need sunlight to grow. What should you do?",
        options: [
          "Put one plant in sunlight, one in shade, measure growth",
          "Give different amounts of water to plants",
          "Use different types of soil",
          "Change the temperature of the room"
        ],
        correctAnswer: 0,
        explanation: "To test sunlight's effect, you need a control (sunlight) and experimental group (shade).",
        difficulty: "hard"
      }
    ],
    time_limit_minutes: 20,
    passing_score: 0.75,
    difficulty_level: "medium"
  }
]

export const demoWeeklyFocus = [
  {
    week_start: "2024-12-09",
    week_end: "2024-12-13",
    theme: "Exploring Numbers and Nature",
    focus_areas: [
      "Understanding fractions through real-world examples",
      "Learning about plant life cycles and photosynthesis",
      "Connecting math and science concepts"
    ],
    key_concepts: [
      "Fractions as parts of a whole",
      "Photosynthesis process",
      "Measurement and data collection",
      "Scientific method"
    ],
    activities: {
      monday: {
        math: "Fraction Pizza Party - Create and share fractions",
        science: "Plant Observation - Document plant growth"
      },
      tuesday: {
        math: "Fraction Art Gallery - Visual fraction representations",
        science: "Sunlight Experiments - Test plant needs"
      },
      wednesday: {
        math: "Fraction Games Day - Interactive fraction activities",
        science: "Photosynthesis Models - Build working models"
      },
      thursday: {
        math: "Fraction Word Problems - Real-world applications",
        science: "Plant Journal - Record observations"
      },
      friday: {
        math: "Fraction Quiz and Review",
        science: "Week in Review - Share discoveries"
      }
    },
    assessment_goals: [
      "Students can identify and create fractions",
      "Students understand basic photosynthesis",
      "Students can design simple experiments",
      "Students connect math and science concepts"
    ]
  }
]

export const demoContentEmbeddings = [
  {
    content_type: "lesson_introduction",
    title: "Welcome to Fractions",
    content: "Fractions are a way to represent parts of a whole. Just like when you share a pizza with friends, fractions help us understand how much of something we have or need. Today we'll explore fractions through fun, real-world examples that will make you see fractions everywhere around you!",
    metadata: {
      subject: "Mathematics",
      grade_level: "3rd Grade",
      difficulty: "easy",
      learning_objective: "Introduction to fraction concepts"
    }
  },
  {
    content_type: "science_explanation",
    title: "How Plants Make Food",
    content: "Plants are amazing food factories! Through a process called photosynthesis, plants use sunlight, water, and carbon dioxide to create their own food. This process not only feeds the plant but also produces oxygen that we need to breathe. Without plants, life on Earth as we know it wouldn't be possible!",
    metadata: {
      subject: "Science",
      grade_level: "4th Grade",
      difficulty: "medium",
      learning_objective: "Understanding photosynthesis"
    }
  },
  {
    content_type: "math_problem",
    title: "Pizza Fraction Challenge",
    content: "Sarah ordered a large pizza cut into 8 equal slices. She ate 3 slices and her friend ate 2 slices. What fraction of the pizza is left? How would you represent this visually? Can you think of other ways to show this fraction?",
    metadata: {
      subject: "Mathematics",
      grade_level: "3rd Grade",
      difficulty: "medium",
      learning_objective: "Fraction subtraction and visualization"
    }
  }
]

// Seed function to populate the database
export async function seedDemoData() {
  console.log('🌱 Starting demo data seeding...')

  try {
    // Insert lesson plans
    console.log('📚 Inserting lesson plans...')
    for (const lesson of demoLessonPlans) {
      const { data, error } = await supabaseAdmin
        .from('lesson_plans')
        .insert(lesson)
        .select()
        .single()

      if (error) {
        console.error('Error inserting lesson plan:', error)
      } else {
        console.log(`✅ Inserted lesson: ${lesson.title}`)

        // Insert associated quizzes
        const relatedQuiz = demoQuizzes.find(q =>
          q.title.toLowerCase().includes(lesson.subject.toLowerCase().split(' ')[0])
        )

        if (relatedQuiz) {
          const { error: quizError } = await supabaseAdmin
            .from('interactive_quizzes')
            .insert({
              ...relatedQuiz,
              lesson_plan_id: data.id
            })

          if (quizError) {
            console.error('Error inserting quiz:', quizError)
          } else {
            console.log(`✅ Inserted quiz: ${relatedQuiz.title}`)
          }
        }
      }
    }

    // Insert weekly focus
    console.log('📅 Inserting weekly focus...')
    for (const week of demoWeeklyFocus) {
      const { error } = await supabaseAdmin
        .from('weekly_focus')
        .insert(week)

      if (error) {
        console.error('Error inserting weekly focus:', error)
      } else {
        console.log(`✅ Inserted weekly focus: ${week.theme}`)
      }
    }

    // Insert content embeddings (without actual embeddings for demo)
    console.log('🧠 Inserting content embeddings...')
    for (const content of demoContentEmbeddings) {
      const { error } = await supabaseAdmin
        .from('content_embeddings')
        .insert({
          ...content,
          embedding: null // In production, this would be generated by OpenAI
        })

      if (error) {
        console.error('Error inserting content embedding:', error)
      } else {
        console.log(`✅ Inserted content: ${content.title}`)
      }
    }

    console.log('🎉 Demo data seeding completed!')
    return { success: true, message: 'Demo data seeded successfully' }

  } catch (error) {
    console.error('❌ Error seeding demo data:', error)
    return { success: false, error: error.message }
  }
}

// Function to get this week's focus
export async function getCurrentWeekFocus() {
  const today = new Date()
  const { data, error } = await supabase
    .from('weekly_focus')
    .select('*')
    .lte('week_start', today.toISOString().split('T')[0])
    .gte('week_end', today.toISOString().split('T')[0])
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching weekly focus:', error)
    return null
  }

  return data
}

// Function to get lesson plan by subject and grade
export async function getLessonPlan(subject: string, gradeLevel: string) {
  const { data, error } = await supabase
    .from('lesson_plans')
    .select(`
      *,
      interactive_quizzes (*)
    `)
    .eq('subject', subject)
    .eq('grade_level', gradeLevel)
    .single()

  if (error) {
    console.error('Error fetching lesson plan:', error)
    return null
  }

  return data
}

// Function to get student's progress
export async function getStudentProgress(studentId: string, lessonPlanId: string) {
  const { data, error } = await supabase
    .from('student_progress')
    .select('*')
    .eq('student_id', studentId)
    .eq('lesson_plan_id', lessonPlanId)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching student progress:', error)
    return null
  }

  return data
}

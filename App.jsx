import React, { useState } from 'react'

const marksData = {
  Mathematics: [
    { chapter: 'Matrices & Determinants', questions: 3 },
    { chapter: 'Probability', questions: 3 },
    { chapter: 'Coordinate Geometry', questions: 3 },
    { chapter: 'Integration', questions: 2 },
    { chapter: 'Complex Numbers', questions: 2 },
    { chapter: 'Differentiation', questions: 2 },
  ],
  Physics: [
    { chapter: 'Modern Physics', questions: 5 },
    { chapter: 'Optics', questions: 3 },
    { chapter: 'Electrostatics', questions: 3 },
    { chapter: 'Thermodynamics', questions: 3 },
    { chapter: 'Current Electricity', questions: 2 },
    { chapter: 'Magnetism', questions: 2 },
  ],
  Chemistry: [
    { chapter: 'Transition & Coordination Compounds', questions: 3 },
    { chapter: 'Periodic Table', questions: 3 },
    { chapter: 'Thermodynamics', questions: 2 },
    { chapter: 'Chemical Bonding', questions: 2 },
    { chapter: 'Equilibrium', questions: 2 },
    { chapter: 'Biomolecules', questions: 2 },
  ]
}

export default function App() {
  const [progress, setProgress] = useState({})

  const toggleProgress = (subject, chapter, task) => {
    setProgress(prev => {
      const key = `${subject}-${chapter}-${task}`
      return { ...prev, [key]: !prev[key] }
    })
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1 style={{ color: '#4F46E5' }}>📘 JEE Prep Tracker</h1>
      {Object.entries(marksData).map(([subject, chapters]) => (
        <div key={subject} style={{ marginBottom: '20px' }}>
          <h2>{subject}</h2>
          {chapters.map(ch => (
            <div key={ch.chapter} style={{ margin: '8px 0', padding: '8px', border: '1px solid #ddd', borderRadius: '8px' }}>
              <strong>{ch.chapter}</strong> — {ch.questions} Qs (10 yrs)
              <div style={{ marginTop: '6px' }}>
                {['Notes', 'Module', 'PYQ', 'Races'].map(task => (
                  <label key={task} style={{ marginRight: '12px' }}>
                    <input
                      type="checkbox"
                      checked={progress[`${subject}-${ch.chapter}-${task}`] || false}
                      onChange={() => toggleProgress(subject, ch.chapter, task)}
                    /> {task}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

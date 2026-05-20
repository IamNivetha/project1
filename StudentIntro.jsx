import React from 'react'
import studentIntro from '../assets/stuImg.jpeg'
function StudentIntro() {
    const date = new Date()
  return (
    <div className = "container">
        <div className = "student-card">
     <p><strong>Name:</strong> "Nivetha"</p>
      <p><strong>School:</strong> "Komarasamy Gounder Matric Higher Secondary School"</p>
      <p><strong>College:</strong> "Karpagam College of Engineering"</p>
      <p><strong>Date:</strong> {date.toLocaleString('en-GB')}</p>
      <img src = {studentIntro} alt = "studentIntro" style = {{width:"400px", height:"400px"}}/>
    </div>
     </div>
  )
}

export default StudentIntro

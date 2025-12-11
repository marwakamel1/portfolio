import React from 'react'

export default function About() {
  return (
    <div className='bg-page-secondary text-center page-height page-margin text-white  d-flex align-items-center'>
      <div className="container">
           <h2 className='text-uppercase fw-bold text-white mb-4 large-text '>about component</h2>
       <div className='d-flex align-items-center justify-content-center mb-3 gap-3'>
        <div className='separator'></div>
        <div><i class="fa-solid fa-star text-white fa-lg"></i></div>
        <div  className='separator'></div>
      </div>
      <div className="row ">
        <div className="col-md-6 ">
          <p className='fs-5 text-start'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
        <div className="col-md-6 ">
          <p className='fs-5  text-start'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
      </div>
      </div>
    
    </div>
  )
}

import React from 'react'
import NavigationBar from './NavigationBar'

const AddStudent = () => {
  return (
    <div>
      <NavigationBar />
      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row">

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Admission Number</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Full Name</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Date of Birth</label>
                <input type="date" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Gender</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Class / Grade</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Section</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Parent / Guardian Name</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Contact Number</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Email Address</label>
                <input type="email" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">Address</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                <br />
                <button className="btn btn-primary">Submit</button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddStudent
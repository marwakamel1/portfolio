import React from "react";

export default function Footer() {
  return (
    <>
      <div className="w-100   text-white">
        <div className="footer  bg-main  text-white">
         
          <div className="container ">
            <div className="row row-gap-5">
              <div className="col-md-4 text-center ">
                <h2 className="text-uppercase">LOCATION</h2>
                <p className="fs-5">2215 John Daniel Drive</p>
                <p className="fs-5">Clark, MO 65243</p>
              </div>
              <div className="col-md-4 text-center ">
                <h2 className="text-uppercase mb-3">AROUND THE WEB</h2>
                <ul className="d-flex gap-2 list-unstyled justify-content-center">
                  <li className="rounded-circle border border-1 border-white d-flex justify-content-center align-items-center social-icon ">
                    <i className="fa-brands fa-facebook fa-lg"></i>
                  </li>
                  <li className="rounded-circle border border-1 border-white d-flex justify-content-center align-items-center social-icon ">
                    <i className="fa-brands fa-twitter fa-lg"></i>
                  </li>
                  <li className="rounded-circle border border-1 border-white d-flex justify-content-center align-items-center social-icon ">
                    <i className="fa-brands fa-linkedin-in fa-lg"></i>
                  </li>
                  <li className="rounded-circle border border-1 border-white d-flex justify-content-center align-items-center social-icon ">
                    <i className="fa-solid fa-globe fa-lg"></i>
                  </li>
                </ul>
              </div>
              <div className="col-md-4 text-center ">
                <h2 className="text-uppercase">ABOUT FREELANCER</h2>
                <p className="fs-5">
                  Freelance is a free to use, licensed Bootstrap theme created
                  by Route
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="rights text-center py-4">
          <div className="container"><p className="text-white m-0 fs-5">Copyright © Your Website 2021</p></div>
          
        </div>
      </div>
    </>
  );
}

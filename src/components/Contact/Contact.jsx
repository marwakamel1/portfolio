import React, { useState } from "react";

export default function Contact() {

    const [userName, setUserName] = useState("");
    const [userAge, setUserAge] = useState("");
   const [userEmail, setUserEmail] = useState("");
    const [password, setPassword] = useState("");
  return (
    <div className=" text-center page-height page-margin text-main d-flex align-items-center">
      <div className="container">
        <h2 className="text-uppercase fw-bold  mb-4 large-text text-main">
          conatct section
        </h2>
        <div className="d-flex align-items-center justify-content-center mb-3 gap-3">
          <div className="separator bg-main"></div>
          <div>
            <i class="fa-solid fa-star  fa-lg"></i>
          </div>
          <div className="separator bg-main"></div>
        </div>
        <form className="mx-auto d-flex flex-column gap-3 text-start">
          <div className="mb-3">
            <label  for="userName" className={`position-relative fs-5  ${userName ? "top-0" : "top-40"}`}>userName : </label>
               <input
              type="text"
              className="form-control border-0 border-bottom form-control-lg py-3 position-relative"     
              placeholder="userName"
              id="userName"
              onChange={(e) => setUserName(e.target.value)}
            />
               <label  for="userAge" className={`position-relative fs-5  ${userAge ? "top-0" : "top-40"}`}>userAge : </label>
               <input
              type="text"
              className="form-control border-0 border-bottom form-control-lg py-3 position-relative"     
              placeholder="userAge"
              id="userAge"
              onChange={(e) => setUserAge(e.target.value)}
            />
            <label  for="userEmail" className={`position-relative fs-5 ${userEmail ? "top-0" : "top-40"}`}>userEmail : </label>
            <input
              type="email"
              className="form-control border-0 border-bottom form-control-lg py-3 position-relative"
              placeholder="userEmail"
              id="userEmail"
              onChange={(e) => setUserEmail(e.target.value)}  

            />
             <label  for="userPassword" className={`position-relative fs-5 ${password ? "top-0" : "top-40"}`}>userPassword : </label>
            <input
              type="password"
              className="form-control border-0 border-bottom form-control-lg py-3 position-relative"
              placeholder="userPassword"
              id="userPassword"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
       
    
          <button type="submit" className="btn btn-primary bg-page-secondary align-self-start submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

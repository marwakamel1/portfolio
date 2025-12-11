import React, { useState } from "react";
import img1 from "../../assets/poert1.png";
import img2 from "../../assets/port2.png";
import img3 from "../../assets/port3.png";

export default function Portfolio() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className=" text-center page-height page-margin text-main d-flex align-items-center py-5">
      {selectedImg && (
        <div className="portfolio-modal" onClick={() => setSelectedImg(null)}>
          <img
            src={selectedImg}
            alt="portfolio img"
            className="rounded-3 h-auto"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      <div className="container">
        <h2 className="text-uppercase fw-bold  mb-4 large-text text-main">
          portfolio component
        </h2>
        <div className="d-flex align-items-center justify-content-center mb-3 gap-3">
          <div className="separator bg-main"></div>
          <div>
            <i class="fa-solid fa-star  fa-lg"></i>
          </div>
          <div className="separator bg-main"></div>
        </div>
        <div className="row row-gap-5 gx-5">
          <div className="col-md-6 col-xl-4">
            <div
              className="img-container position-relative overflow-hidden rounded-3 cursor-pointer "
              onClick={() => setSelectedImg(img1)}
            >
              <img src={img1} alt="portfolio img" className="w-100 rounded-3" />
              <div className="overlay position-absolute bg-page-secondary bg-opacity-50 d-flex align-items-center justify-content-center">
                <i className="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>
          <div className="colmd-6 col-xl-4">
            <div
              className="img-container position-relative overflow-hidden rounded-3 cursor-pointer "
              onClick={() => setSelectedImg(img2)}
            >
              <img src={img2} alt="portfolio img" className="w-100 rounded-3" />
              <div className="overlay position-absolute bg-page-secondary bg-opacity-50 d-flex align-items-center justify-content-center">
                <i className="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-xl-4">
            <div
              className="img-container position-relative overflow-hidden rounded-3 cursor-pointer "
              onClick={() => setSelectedImg(img3)}
            >
              <img src={img3} alt="portfolio img" className="w-100 rounded-3" />
              <div className="overlay position-absolute bg-page-secondary bg-opacity-50 d-flex align-items-center justify-content-center">
                <i className="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-xl-4">
            <div
              className="img-container position-relative overflow-hidden rounded-3 cursor-pointer "
              onClick={() => setSelectedImg(img1)}
            >
              <img src={img1} alt="portfolio img" className="w-100 rounded-3" />
              <div className="overlay position-absolute bg-page-secondary bg-opacity-50 d-flex align-items-center justify-content-center">
                <i className="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-xl-4">
            <div
              className="img-container position-relative overflow-hidden rounded-3 cursor-pointer "
              onClick={() => setSelectedImg(img2)}
            >
              <img src={img2} alt="portfolio img" className="w-100 rounded-3" />
              <div className="overlay position-absolute bg-page-secondary bg-opacity-50 d-flex align-items-center justify-content-center">
                <i className="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-xl-4">
            <div
              className="img-container position-relative overflow-hidden rounded-3 cursor-pointer "
              onClick={() => setSelectedImg(img3)}
            >
              <img src={img3} alt="portfolio img" className="w-100 rounded-3" />
              <div className="overlay position-absolute bg-page-secondary bg-opacity-50 d-flex align-items-center justify-content-center">
                <i className="fa-solid fa-plus text-white"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

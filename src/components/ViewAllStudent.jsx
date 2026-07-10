import React, { useState } from "react";
import NavigationBar from "./NavigationBar";

const ViewAllStudents = () => {
  const [data] = useState([
    {
      admissionNumber: 1234,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAjyrNIr7SaNGYBLX9u3r790QY3HdaCwuSsHDvZbKlfw&s",
      fullName: "Liya",
      gender: "Female",
      section: "10A",
      contactNumber: 123456789,
      emailAddress: "liya123@gmail.com",
    },
    {
      admissionNumber: 8564,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5nVLS7ubsVKZ7LN0_Gp6gn7tyJCNH_uuzM3l9EM0nVg&s=10",
      fullName: "John",
      gender: "Male",
      section: "MBA",
      contactNumber: 1212522322,
      emailAddress: "john123@gmail.com",
    },
    {
      admissionNumber: 1521,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYjoR0CkS1HN2mR5sbbRKcnCnXsRn9y_zJ7dwSBdqc4Q&s=10",
      fullName: "Anu",
      gender: "Female",
      section: "MCA",
      contactNumber: 12364859,
      emailAddress: "anu123@gmail.com",
    },
    {
      admissionNumber: 7441,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSus2m-TPom908p53rz4wbfVmcLzn8Ryht9f8XOKcU9Hw&s=10",
      fullName: "Sanjay",
      gender: "Male",
      section: "12A",
      contactNumber: 78931469,
      emailAddress: "sanju123@gmail.com",
    },
    {
      admissionNumber: 1552,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKHPD0oWRF4HSWPOB8c8gRt8zJS83vuum-l83x2XruDg&s=10",
      fullName: "Ann",
      gender: "Female",
      section: "MCA",
      contactNumber: 736948215,
      emailAddress: "ann123@gmail.com",
    },
    {
      admissionNumber: 2227,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr2vYTjqGtV_IE9FT31zuQkypLApjGV3CFgE8V5MMwvQ&s=10",
      fullName: "Riya",
      gender: "Female",
      section: "MBA",
      contactNumber: 153697842,
      emailAddress: "riya123@gmail.com",
    },
    {
      admissionNumber: 5122,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1o3nbTF1nLxA6FCjXdXf2qnpWY0CaCC2TrW6PMpNo0A&s=10",
      fullName: "Angel",
      gender: "Female",
      section: "MCA",
      contactNumber: 185975263,
      emailAddress: "angel123@gmail.com",
    },
    {
      admissionNumber: 7122,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRruB5ItC7sYxT751og_zuDSMgVHW5xXWJk48W2fDV3_g&s=10",
      fullName: "Rahul",
      gender: "Male",
      section: "10A",
      contactNumber: 18462252,
      emailAddress: "rahul123@gmail.com",
    },
    {
      admissionNumber: 4222,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx7DEJkn0EA9LtdnKbuCx3XEBVnv4mNprgRzjBwYdl-Q&s=10",
      fullName: "Sneha",
      gender: "Female",
      section: "MCA",
      contactNumber: 151154415,
      emailAddress: "sneha123@gmail.com",
    },
    {
      admissionNumber: 8456,
      avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2CsMEk5QE4TGiZjnig8x3DIROrFKcS_A4nuJTnT2zOw&s=100",
      fullName: "Maha",
      gender: "Female",
      section: "BCA",
      contactNumber: 485632276,
      emailAddress: "maha123@gmail.com",
    },
  ]);

  return (
    <div>
      <NavigationBar />

      <div className="container mt-4">
        <div className="row g-4">
          {data.map((value, index) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
              <div className="card h-100 shadow-sm">
                <img
                  src={value.avatar}
                  className="card-img-top"
                  alt={value.fullName}
                  style={{ height: "220px", objectFit: "cover" }}
                />

                <div className="card-body text-center">
                  <h5 className="card-title">{value.fullName}</h5>

                  <p className="card-text">
                    Admission No: {value.admissionNumber}
                  </p>

                  <p className="card-text fw-bold">
                    Gender: {value.gender}
                  </p>

                  <p className="card-text">
                    Section: {value.section}
                  </p>

                  <p className="card-text">
                    Contact: {value.contactNumber}
                  </p>

                  <p className="card-text">
                    {value.emailAddress}
                  </p>

                  <button className="btn btn-success w-100">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewAllStudents;
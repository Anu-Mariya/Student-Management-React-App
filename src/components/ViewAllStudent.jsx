import React from "react";
import NavigationBar from "./NavigationBar";

const ViewAllStudents = () => {
  return (
    <div>
      <NavigationBar />

      <div className="container mt-4">
        <div className="row g-4">

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="data:image/jpeg;base64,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"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Riya</h5>
                <p className="card-text">Admission No: 1001</p>
                <p className="card-text fw-bold">Class: 10 A</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="data:image/jpeg;base64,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"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Rahul</h5>
                <p className="card-text">Admission No: 1002</p>
                <p className="card-text fw-bold">Class: 9 B</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAyQMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAADAAECBAUGBwj/xAA2EAACAgIBAgMGBAUDBQAAAAABAgADBBEFEiEGEzEiQVFhcZEHFDKBI0KhscEzUtEWJEPw8f/EABkBAQADAQEAAAAAAAAAAAAAAAABAgMEBf/EAB8RAQADAAICAwEAAAAAAAAAAAABAhEDEiExEzJBBP/aAAwDAQACEQMRAD8A08SjQmlWnaCoQAS0g7SFoSRYZBIoIZRIElEKokUEKBASiTAjSYkmkBJgRhJLCNOBJARajWWV0qWsYKo9SYEtRwO8xec8T4HDYnn2N5m0JVU7lj7h8pl8P4+weSurpNYpdwv627dR92z+0jYTkuvIjakl0VDL3BG4pKEdRajxQhHpi6ZKKBHUYiTkSJIgRIkQhkSIAisbUmYtQOdrEOog6xDIJCREEMkGohUhOiKIQSAkxCEwJICREmIDiTEgJMQJA67meKfiN4nyr+buxFsuppp9g0h9d+/ft+09kzugYV5sfoRUJY712HefL/KZVudyORc77ay1iDodxvQ/pIlNZxbyeTuZ9u7H0HtHcS5bKOoeoIOv6zTp4UYvBZGdnVs2gor6Ts9zNDw/4eq5o2I1Xlla+rr7jXwAMz+SG/xWdj+HvjMZF1XG57e3YNV2E7B+RM9L9e8+YSlvF8gayfbpu7d9eh7T6D8HcmvK8Dj5CsSxB2Ce47n1mkZ+MbQ24o8aWUKNHigNFFEYQiZEyZkZIgRG1JGKBz1cOkDX6Q6+khIqwiiDWFEAiycgJMQJiSEiI4gSEmsgDJgwKPiDEtz+EzsOhitl9DIrDtokdp87cNxD3ZN6XDyziuOsDuOx7z6a1sfL0M8sGBRxPLZ3QepPN9SPRQT2mXNbrDo/np3tihl8/j5GLXg04SCvqUMxJb3/AAK6P3nRV8nhcFitl24tpXI1sL3+wJ7CWcnluFSuvrrHWf1OF2Kx8TqW8nN4DN4qmy26q6lGCbBIZdnXYeuu/f5Tj3Xdme3mvi3Dp5PJXP42uzouK6Rhs72ew0T3nrHgPEsw/D2NVerBwgIDLo9PqNj4+sDR4a4zI8o4aLXWbFufywPa6ewnR41IoUqoIUnY7zs4/MODn8SKR2jRGNNWBRo8aSgooooDRtR4oEDG1JGRk4OfQQ6QKQ6yEiLCiDWEWQJiEEGJMQJCTEgJMekBxJiQEmsAg7zjfF/Gaxrc8Ust/Qq2jo7kLvv1fDvudkvYzF8Xcnx3G8Yy8letQyFaqoHuXcjsAP3lb17VmF+O0xaJed1Yq4eWuWuVcmJkqA3l2KoU/UgidBdjNk8Nk43FWvabU/iNf5TKo959jvvU5TA5a3iL2qyccZGK57L6kT0Xg2S/j/MqwfyyWgnp9CRrfpOGN9S9SbRmrnhLEODw9SW2FrAAo2e5m57pjeDOSq5jw5iZ1RXbAq4AO1YHRU777E2TO6letceVyW7WmZNGjxpdQo0cxoCjR40BbjEx9RtSQ0aOY0DASGWV0hlMAywgglhBAKJISAMkJCRAZMQYkxAkIRRv6QbutVbWWHSIpZj8AO88q5Hxnn8otzVZDVUh2CV19trvts+u9Sl79IXpSby9H5fxFxPDA/n8xFtA2Kk9pz+wnlnjnxDT4nzuPeiqyvHxW6lFh7sSe5I/YTCzGFjFukKT6gQfQWrUjtqYW5Js6K8UVnXVYGIucOmwe3Qd7HvE6tOW/JYZQd26ND5TmvCnKYaMBylq0GtPLFr/AKXX3An4j/Mu3ZlWblhsevpx010E/wA3z+nwnNOuyJiYF4i/K8L8UDjNtrLDY6N6FmO9f4mph/iJU4sGXx1ivWAW8twdj6TneWyet6UB31PsH5ATnrW8rPrc/ps3W30M1pe0frG/FW3uHrOF4x4nKsRGa2nrOgbE0PuDOgI1PHuGoPng/qWrZG56P4WzzlYr4tjbtoICnf6kPp/xN+Lm7Tkubl4OsbDZMaKNOhzFFGihB9xo0UBGNH3GkjnKzDLK6GHWEjrCAwKmEEAqyYggZMGQCqYRYFTCAxg5v8ReRbD8N241J/j5fsKB69G/a/p2/eeP4T9GWKt+zZ7P767f2nb/AInZZs52mpSdYtK/du5/pqcTyTFCLdaurIYke/RnLedtjr469a6usvV+r1EaxlrVi3YASWPdXmoLcdgW/mT3iHRA7q7qNqffMpnG0RqjVhHMYfm1IT+RN+nzPzl7EzMnhrhR0vfgnXYd2q3/ALfiPlC5VYXVnqAN9oTHK2+UwIIPTqR2T1XbXW+9HRgyBex+v/2Z+enYN7wwM1lUWZBCQPI0IqAEj2u5J+Up+tJAXPam78rSOwpDO2/5ie39BOh47lLOPxzyNemOMf4ij+ZO2x9gfvOFoylt5PMvUewrBR+wmuua9mDZx1a7awgMw/3n/iXyaz4Z7FonXtVF9eVRXkUt1V2oHVviCNyRlDgaBicLh46/prqCiXtzvr5iHnW9yaLcbcUlU+4txo0kLcW4xMbcGuaRodD2lKtpZVu0kWlMIplZHhVeQkdZMGADQgYQDqYRTK6mFUyB5d4/Cf8AVt1atsvTWxB+OiP8CcnyA/gL1etZ6WPxHp/bX2m540sN/jDkG3/putan4AKo/vuY+UTbW5K9x+r/AN+c45+zur9WNhtbivuttaPxmzRy7gjzkD1n9XbvMXz6abHSxu6t7vfCLkUW7FTjfwMtNdVraYdlj+XdWGrdbK2GvmJRybfyLuznppXWh8T3/wCJg4XIvhP7JJBPpA8vyzZrKSoVVHoD6n4zOOOdaTyRjosXngrdZ2B8PlA8zzf5mkJWent3nIfmLAu9wuILcu3yx395J9AJp8cQynlmfDV46wU41lx7nqGvmx9JqUZY4+pahps7I/SPXywfefnMqsNj0IERGuBJG2UKhP1Pw0JZwVxca4XX5IszHPcgFtfIaEraIWrP49/4K2y3hcNrv9TygG+suzN8O3LkcNjWorKjL2DDR9Zozrp9YcdvtJRRiY25ZVKMY240GlFFuNuSq4+tvnLNbTOqeWq3hZeVoVWlRHhkaBZBk1MAphA0hI6mGUysrQqt3geN+KWYeKuVI92S3b7SktwZgexb3jfcwvjdmp8X8sd6IvB+oKKf8zEfNoYAW76h71HpOSa+XXW2Q7fws3Dsei/Cx7LCSRayq2z8Nztl4zw/n4vTlcVh2gd+9I2PoR6Tw6rLx1u8x39v4oChP10Zu8f4u5LCp8vGy6L06tmuzsQPruUnjtviWteSsxkw73K/D3wvkt1Url4m/dXeWH2bc4PmOGwuH5e/jRV+ZqQgiy3QYgj4zZwPHFWQejIbyLR/Nva/eYXirLryM+vLt6bCV6VZT2Mis33JTaKddqpZXBYYfzK7P4XR7VaPsq3eWOIxEqW/Gr06Mi2bI7nvo7+8ysnkGFKeU+mV+46exHzlviOeTGyfNtqr9pehgoIBH3mkxaYYxNdW8nhaW/0MjyrFJ7NNrggDU9OXVT5q6C2IvqJUyOS4LLsFnnrWT69Td9zX8O1YGRlpZi5VdgB9pervM53Maxm69U4esU8XjVgaCoO0tEyFQ6KK1+CgR9zurGQ8+07J48juLcsqluMTIkxiYQluRjbjbkjgce7Yl2t+0wMLI3rv7prVWbAkLNJGlhGmcjywlkC8rwgaVEeEDQLaNCq3eVEeFV4HlX4nY7UeKmu6fYyaEcfMj2T/AGWce4Te+g7+Qnrn4jcBkc5xld+Dp8nDJYVH/wAqkdwPn7546PLJPRaamHqre6YWr5b1t4T6lX0qY/tIuWf0pUH5xG21B3tpIgmvsZulX+pA1IisyTaEq2NZfzNbYaAEE1oU625APoPd9JYwMK7JyBXV1FyR+r3k/WRswwmUaXJ8zzOg+nY7/rNI451TtGAq62HpbevXe4dcXr/TYp38RE2CosKK7MykjsBCNhOK9oST75b4bz6V+Sse00wrh6Cv7Ts/w24TJzubW1mRcfG1ZYQe7fAa+c47CS61TivgZF5d9I+OpNgIAOhr19R2ntn4ecDbwXB/92H/ADWQepxZ+pV/lU9/ds/eZ9J3JaTeM2HWFtxtyPVG3NmEp7iJ7QfVFuEJbiJkC0iWkie4uqC6ouqB5DgWN27zfxnY67+6KKF11GPbvD1sYopCFlGMMpMUUAqkwikxRQDVkzxP8TqqqfF+alNSVqFrJCDWyV2SfnsxRSJ9pcrQAWOxuW6QFbYAiil+OFLy1uOtajJeyrSlamca+I1r+8y2ybFvWwa2GBHaKKWn2VdZbgUKuG3tH8xg05Tgnt1v1b18u3pD4NFQs6QigaEUU6+KPDk5Z8vSfA9KY/G5C0jpDXliPn0LN5zo9oopy833l0cX0hAkxbMUUyXLZjEmKKA2zIEmKKSG2YtmKKSP/9k="
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Neha</h5>
                <p className="card-text">Admission No: 1003</p>
                <p className="card-text fw-bold">Class: 8 A</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi80wTI-5N-edqmsoCkgKppkhffQdZNHbouRpFgv8L3A&s=10"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">John</h5>
                <p className="card-text">Admission No: 1004</p>
                <p className="card-text fw-bold">Class: 10 B</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx6P-pBcOvo0NdlnpQiVA91tqZAf-NO6IzG_YAjySafg&s=10"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Sneha</h5>
                <p className="card-text">Admission No: 1005</p>
                <p className="card-text fw-bold">Class: 9 A</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNS-31_f26CThI65fNgO7SLB-48vEAnVotFahgLc525g&s=10"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Sanjay</h5>
                <p className="card-text">Admission No: 1006</p>
                <p className="card-text fw-bold">Class: 8 B</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYNJ2yXZgwg-_nFKER_qmZl_7Z5KcxikE49mF0prhNoQ&s=10"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Akhil</h5>
                <p className="card-text">Admission No: 1007</p>
                <p className="card-text fw-bold">Class: 7 A</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="data:image/jpeg;base64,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"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Meera</h5>
                <p className="card-text">Admission No: 1008</p>
                <p className="card-text fw-bold">Class: 10 C</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxBtea7w6towTWT6G14tgXhDDcHhDbEx8gDTdFwtPr0g&s"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Arya</h5>
                <p className="card-text">Admission No: 1009</p>
                <p className="card-text fw-bold">Class: 9 C</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTucNblpYnnqDwTvmC2X1ZmFWKr-h54-xvIRonHR7jcNQ&s=10"
                className="card-img-top"
                alt="Student"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">Joseph</h5>
                <p className="card-text">Admission No: 1010</p>
                <p className="card-text fw-bold">Class: 8 C</p>
                <button className="btn btn-success w-100">View Details</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewAllStudents;
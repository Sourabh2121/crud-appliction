"use client";
import React from "react";
import { useEffect, useState } from "react";

const FormCreate = () => {
  const [firstName, setFirstName] = useState("");
  const [gender, setGender] = useState("");
  const [comment, setComment] = useState("");
  const [file, setFile] = useState(null);
  console.log(firstName, gender, comment);
  const sendFormUsingJson = async () => {
    try {
      const sendFormData = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}posts/add`,
        {
          method: "post",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: firstName,
            gender: gender,
            comment: comment,
            userId: 5,
            file: file,
          }),
        }
      );
      const res = await sendFormData.json();
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  const sendFormData = async () => {
    try {
      let fd = new FormData();
      fd.append("name", firstName);
      fd.append("gender", gender);
      fd.append("comment", comment);
      fd.append("file", file);
      fd.append("userId", 5);
      if (comment === "") {
        console.log("add comment");
        return;
      }
      const sendFormData = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}posts/add`,
        {
          method: "post",
          body: fd,
        }
      );
      const res = await sendFormData.json();
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  const UpdateFormData = async () => {
    try {
      let fd = new FormData();
      fd.append("name", firstName);
      fd.append("gender", gender);
      fd.append("comment", comment);
      fd.append("file", file);
      fd.append("userId", 5);
      if (comment === "") {
        console.log("add comment");
        return;
      }
      const sendFormData = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}posts/add`,
        {
          method: "post",
          body: fd,
        }
      );
      const res = await sendFormData.json();
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div class="container">
        <div class="row">
          <div class="col-md-6 mb-3">
            <label class="form-label">Name</label>
            <input
              type="text"
              class="form-control"
              placeholder="Enter your name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div class="col-md-6 mb-3">
            <label class="form-label">Gender</label>
            <div class="d-flex gap-3">
              <div class="form-check">
                <input
                  class="form-check-input"
                  type="radio"
                  name="gender"
                  id="male"
                  value="Male"
                  checked={gender === "Male"}
                  onChange={(e) => setGender(e.target.value)}
                />
                <label class="form-check-label" for="male">
                  Male
                </label>
              </div>

              <div class="form-check">
                <input
                  class="form-check-input"
                  type="radio"
                  name="gender"
                  id="female"
                  value="Female"
                  checked={gender === "Female"}
                  onChange={(e) => setGender(e.target.value)}
                />
                <label class="form-check-label" for="female">
                  Female
                </label>
              </div>
            </div>
          </div>

          <div class="col-12 mb-3">
            <label class="form-label">Comment</label>
            <textarea
              class="form-control"
              rows="3"
              placeholder="Enter your comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
          </div>
          <div class="col-12 mb-3">
            <label class="form-label">Upload File</label>
            <input
              type="file"
              class="form-control"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>
          <div class="col-12 mb-3">
            <button onClick={() => sendFormData()} className="btn btn-success">
              submit 21
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FormCreate;

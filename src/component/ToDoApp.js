"use client";
import React, { useRef } from "react";
import { useEffect, useState } from "react";

const ToDoApp = () => {
  const [firstName, setFirstName] = useState("");
  const [comment, setComment] = useState("");
  const [totalCard, settTotalCard] = useState([]);
  const [editId, setEditId] = useState(null);
  const [token, setToken] = useState(null);
  const [refreshItems, setRefreshItems] = useState(false);

  //   post data
  const addCrud = async () => {
    try {
      const sendFormData = await fetch(
        `https://crud-appliction-backend.vercel.app/items`,
        {
          method: "post",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: firstName,
            description: comment,
          }),
        }
      );
      setRefreshItems(!refreshItems);
      setFirstName("");
      setComment("");
    } catch (error) {
      console.log(error);
    }
  };
  // get data
  const fetchCards = async (authToken) => {
    try {
      const data = await fetch(
        "https://crud-appliction-backend.vercel.app/items",
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );

      const res = await data.json();
      settTotalCard(res);
    } catch (error) {
      console.log(error);
    }
  };

  const updateCrud = async (id) => {
    try {
      const res = await fetch(
        `https://crud-appliction-backend.vercel.app/items/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: firstName,
            description: comment,
          }),
        }
      );

      if (!res.ok) return;
      settTotalCard((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, title: firstName, description: comment }
            : item
        )
      );

      setEditId(null);
      setFirstName("");
      setComment("");
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCard = async (id) => {
    try {
      const res = await fetch(
        `https://crud-appliction-backend.vercel.app/items/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res.ok) {
        settTotalCard((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    window.location.href = "/";
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);

    if (storedToken) {
      fetchCards(storedToken);
    }
  }, [refreshItems]);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-end p-3">
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
      {/* Form Section */}
      <div className="row justify-content-center add-cards">
        <div className="col-md-8">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body">
              <h4 className="mb-3 text-center fw-bold text-primary">
                Add / Update Card
              </h4>

              <div className="row">
                <div className="col-md-12 mb-3">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    className="form-control w-100"
                    placeholder="Enter title"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>

                <div className="col-12 mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Write description..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  ></textarea>
                </div>

                <div className="col-12 text-end">
                  {!editId ? (
                    <button
                      onClick={() => addCrud()}
                      className="btn btn-primary px-4"
                    >
                      Submit
                    </button>
                  ) : (
                    <button
                      onClick={() => updateCrud(editId)}
                      className="btn btn-warning px-4"
                    >
                      Update
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Section */}
      <div className="row">
        {totalCard.length > 0 ? (
          totalCard.map((item) => (
            <div className="col-md-4 mb-4" key={item?._id}>
              <div className="card shadow-sm border-0 h-100">
                <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">{item?.title}</h5>

                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => {
                      setEditId(item._id);
                      setFirstName(item.title);
                      setComment(item.description);
                    }}
                  >
                    Edit
                  </button>
                </div>

                <div className="card-body">
                  <p className="text-muted mb-0">{item?.description}</p>
                </div>

                <div className="card-footer bg-white border-0 text-end">
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => deleteCard(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-muted">No cards available</p>
        )}
      </div>
    </div>
  );
};

export default ToDoApp;

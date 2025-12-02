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
      const sendFormData = await fetch(`http://localhost:5000/items`, {
        method: "post",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: firstName,
          description: comment,
        }),
      });
      setRefreshItems(!refreshItems);
      setFirstName("");
      setComment("");
    } catch (error) {
      console.log(error);
    }
  };
  // get data
  const fetchCards = async () => {
    try {
      const data = await fetch("http://localhost:5000/items", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const res = await data.json();
      settTotalCard(res);
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  const updateCrud = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/items/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: firstName,
        }),
      });

      await res.json();
      fetchCards();
      setEditId(null);
      setFirstName("");
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCard = async (id) => {
    try {
      await fetch(`http://localhost:5000/items/${id}`, {
        method: "DELETE",
      });
      fetchCards();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    fetchCards();
  }, [refreshItems]);
  return (
    <div className="container">
      <div className="row">
        <div class="col-md-6 mb-3">
          <label class="form-label">Title</label>
          <input
            type="text"
            class="form-control"
            placeholder="Enter your name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div class="col-12 mb-3">
          <label class="form-label">Description</label>
          <textarea
            class="form-control"
            rows="3"
            placeholder="Enter your comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
        </div>
        <div class="col-12 mb-3">
          {!editId ? (
            <button onClick={() => addCrud()} className="btn btn-success">
              submit
            </button>
          ) : (
            <button
              onClick={() => updateCrud(editId)}
              className="btn btn-success"
            >
              Update
            </button>
          )}
        </div>
      </div>
      <div className="row">
        {totalCard.length > 0 ? (
          totalCard.map((item, index) => {
            return (
              <div className="col-md-4 mb-3" key={item?._id}>
                <div className="card p-3 shadow-lg h-100">
                  <div className="d-flex card-header justify-content-between">
                    <h5>{item?.title}</h5>
                    <button
                      className="btn btn-info"
                      onClick={() => {
                        setEditId(item._id);
                        setFirstName(item.title);
                      }}
                    >
                      edit
                    </button>
                  </div>
                  <div className="card-body">
                    <h6>{item?.description}</h6>
                  </div>
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      deleteCard(item._id);
                    }}
                  >
                    delete
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p>No cards available</p>
        )}
      </div>
    </div>
  );
};

export default ToDoApp;

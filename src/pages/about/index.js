"use client";
import FormCreate from "@/component/layout/FormCreate";
import ToDoApp from "@/component/ToDoApp";
import { useEffect, useState } from "react";

const AboutDefault = () => {
  const fetchProducts = async () => {
    try {
      const data = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}products?limit=10`
      );
      const res = await data.json();
      setProduct(res.products);
    } catch (error) {
      console.log(error);
      setProduct([]);
    }
  };

  const sendProducts = async () => {
    try {
      const sendDate = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}posts/add`,
        {
          method: "post",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: title,
            desc: desc,
            userId: 5,
          }),
        }
      );
      const res = await sendDate.json();
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };
  const [product, setProduct] = useState([]);
  const [title, setTitle] = useState("test -1");
  const [desc, setDesc] = useState("desc- 1");
  useEffect(() => {
    const authToken = localStorage.getItem("token");
    if (!authToken) {
      window.location.href = "/";
    }
    fetchProducts();
  }, []);
  return (
    <>
      <div className="row">
        {/* {product.length > 0
          ? product.map((item) => {
              return <ProductComponent item={item} key={item.id} />;
            })
          : "no products"} */}
      </div>
      <div className="text-enter d-flex justify-content-center">
        {/* <button
          className="btn-success btn"
          onClick={() => sendProducts()}
          action=""
        >
          submitt
        </button> */}
      </div>
      {/* <FormCreate /> */}
      <ToDoApp />
    </>
  );
};

// export const FirstSendData = () => {
//   return (

//   );
// };

export const ProductComponent = ({ item }) => {
  return (
    <div className="col-md-4 mb-3 shadow-lg h-100">
      <div className="card p-3">
        <h5>{item?.title}</h5>
        <div className="card-body text-center">
          <img src={item.images[0]} alt="" height="100px" className="" />
          <h6>{item?.description}</h6>
        </div>
      </div>
    </div>
  );
};

// Note: property name must match the layout key in _app.js exactly
AboutDefault.sp = "DefaultLayout";

export default AboutDefault;

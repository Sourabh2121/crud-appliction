import { useDispatch, useSelector } from "react-redux";
import {
  selectConPassword,
  selectError,
  selectName,
  selectPassword,
  setError,
} from "../store/slice/firstSlice";
import { toast } from "react-toastify";

export const useToDo = () => {
  const userName = useSelector(selectName);
  const password = useSelector(selectPassword);
  const conPassword = useSelector(selectConPassword);
  const error = useSelector(selectError);
  const dispatch = useDispatch();

  const validate = () => {
    if (!userName?.trim()) return toast.error("Username is required");
    if (!password?.trim()) return toast.error("Password is required");
    if (password.length < 6)
      return toast.error("Password must be at least 6 characters");
    return "";
  };
  const login = async () => {
    const err = validate();
    if (err) return toast.error(err);

    try {
      const res = await fetch(
        "https://crud-appliction-backend.vercel.app/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: userName,
            password: password,
          }),
        }
      );

      const data = await res.json();
      console.log(data);
      if (data?.status) {
        toast.success(data?.message);
        window.location.href = "/about";
      } else {
        toast.error(data?.message);
      }
      localStorage.setItem("token", data?.token);
    } catch (error) {
      toast.error(error);
    }
  };
  const auth = async () => {
    if (!userName.trim()) {
      toast.error("Username is required");
      return;
    }

    if (!password.trim()) {
      toast.error("Password is required");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    toast.error("");

    try {
      const res = await fetch(
        "https://crud-appliction-backend.vercel.app/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: userName,
            password: password,
            confirmPassword: conPassword,
          }),
        }
      );

      const data = await res.json();
      if (data?.status) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return {
    login,
    auth,
  };
};

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import z from "zod";
import { UserContext } from "../../Context/UserContext";
import { useContext } from "react";
import gorrel from "../../assets/download-cute-gorilla-working-laptop-cartoon-vector-icon-illustration-eps-file-design_561589-4435.jpg"




export default function login() {
  const [apiError, setapiError] = useState("");
  const [isLoadin, setisLoadin] = useState(false);
  let { userLogin, setuserLogin } = useContext(UserContext);

  const navigate = useNavigate();

  const schema = z.object({
    email: z.string().email("invalid email"),
    password: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character"
      ),
  });

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
  });

  let { register, handleSubmit, formState } = form;

  function handleLogin(vlaues) {
    setisLoadin(true);
    axios
      .post(`https://linked-posts.routemisr.com/users/signin`, vlaues)
      .then((res) => {
        if (res.data.message === "success") {
          navigate("/");
          setisLoadin(false);
          localStorage.setItem("userToken", res.data.token)
          setuserLogin(res.data.token);
        }
      })
      .catch((err) => {
        console.log(err)
        setapiError(err.response.data.error);
        setisLoadin(false);
      });
  }


 

  return (
    <>
        <form
          onSubmit={handleSubmit(handleLogin)}
          className="max-w-md pt-4 h-[100vh] mx-auto"
        >
          {apiError && (
            <h1 className="bg-red-500 text-white text-center rounded p-3 m-3">
              {apiError}
            </h1>
          )}
          <div className="relative z-0 w-full mb-5 group pt-1">
            <input
              type="email"
              {...register("email")}
              id="email"
              className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
            />
            <label
              htmlFor="email"
              className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Enter Your Email
            </label>
            {formState.errors.email && formState.touchedFields.email ? (
              <p className="text-red-400 font-semibold text-center my-2">
                {formState.errors.email.message}
              </p>
            ) : (
              ""
            )}
          </div>

          <div className="relative z-0 w-full mb-5 group">
            <input
              type="password"
              {...register("password")}
              id="password"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
            />
            <label
              htmlFor="password"
              className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Enter Your Password
            </label>
            {formState.errors.password && formState.touchedFields.password ? (
              <p className="text-red-400 font-semibold text-center my-2">
                {formState.errors.password.message}
              </p>
            ) : (
              ""
            )}
          </div>

          <button
            disabled={isLoadin}
            type="login"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            {isLoadin ? (
              <i className="fa fa-spinner fa-spin text-white"></i>
            ) : (
              "login"
            )}
          </button>
        </form>
    </>
  );
}

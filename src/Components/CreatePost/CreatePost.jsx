import {  useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function CreatePost() {
  const queryclint = useQueryClient();
  let form = useForm({
    defaultValues: {
      body: "",
      image: "",
    },
  });
  let { register, handleSubmit ,reset } = form;

  async function HandleAddPost(values) {
    console.log(values.body);
    console.log(values?.image[0]);
    let myData = new FormData();
    myData.append("body", values.body);
    if (values?.image && values.image[0]) {
      myData.append("image", values.image[0]);
    }

    let res = await axios
      .post(`https://linked-posts.routemisr.com/posts`, myData, {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((res) => {
        if (res.data.message == "success") {
          reset();
          toast.success("Post Add Successfullly")
          queryclint.invalidateQueries([{ queryKey: " CreatePost" }]);

        }
      })
      .catch((err) => {
      toast.error("Can't Creat Post")
      });
  }

  return (
    <>
      <div className="w-full md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 mx-auto p-4 mb-4 mt-4 ">
        <form onSubmit={handleSubmit(HandleAddPost)}>
          <div className="relative">
            <input
              {...register("body")}
              type="text"
              className="w-full border-4 border-slate-400 rounded-lg p-4 pr-10"
              placeholder="Write Post"
            />
            <label htmlFor="photo">
              <i className="fa-solid fa-image fa-lg absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"></i>
            </label>
            <input
              type="file"
              id="photo"
              className="hidden"
              {...register("image")}
            />
          </div>
          <div>
            <button className="bg-blue-600 text-white mt-2 p-3 rounded-lg cursor-pointer">
              Add Post
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

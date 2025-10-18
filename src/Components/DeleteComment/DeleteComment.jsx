import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import toast from "react-hot-toast";

export default function DeleteComment({ id }) {
  const queryclint = useQueryClient();

  function HandleDeleteComment() {
    axios
      .delete(`https://linked-posts.routemisr.com/comments/${id}`, {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((res) => {

        if (res.data.message == "success") {
          
          toast.success("comment delete successfully");
          queryclint.invalidateQueries([{ queryKey: ["UserPostes"] }]);
        }
      })
      .catch((err) => {

        toast.error("can't delete comment");
      });
  }

  return (
    <>
      <button
        onClick={() => {
          HandleDeleteComment(id);
        }}
        className="bg-gray-900 text-white cursor-pointer m-3 py-3 ps-2 text-center focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5"
      >
        <i class="fa-solid fa-trash"></i>
      </button>
    </>
  );
}

import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import Register from './../Register/Register';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useQueryClient } from '@tanstack/react-query';
export default function CreateComment({ postId }) {
  const queryclient = useQueryClient();
  const [isShow, setIsShow] = useState(false);
  const form = useForm({
    defaultValues: {
      content: "",
      post: postId,
    },
  });

async  function addComment(value) {
  try{console.log(value);
  let res = await axios.post(`https://linked-posts.routemisr.com/comments`, value, {
    headers: {
      token:localStorage.getItem("userToken")
  }});
    console.log(res);
    
    toast.success("you add comment successfully");
    reset()
    queryclient.invalidateQueries({ queryKey: ["UserPostes"] });
        queryclient.invalidateQueries({ queryKey: ["getSinglePost"] });

  } catch (err) {
    console.log(err);
     toast.error("error");
    }
  }
  
  
  const { register, handleSubmit ,reset } = form;
  function changeToggle() {
    setIsShow(true);
  }

  return (
    <>
      <button
        onClick={changeToggle}
        data-modal-target="authentication-modal"
        data-modal-toggle="authentication-modal"
        className="block text-white ms-3 mt-3 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        type="button"
      >
        Add comment
      </button>

      {isShow && (
        <div
          id="authentication-modal"
          tabIndex="-1"
          aria-hidden="true"
          className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
        >
          <div className="relative p-4 w-full max-w-md max-h-full bg-slate-600 mx-auto ">
            <div className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700">
              <div className="flex items-center justify-between bg-slate-600 p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Your Comment
                </h3>
                <button
                  type="button"
                  className="end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                  data-modal-hide="authentication-modal"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />

                  <i
                    onClick={() => setIsShow(false)}
                    className="fa-solid fa-xmark"
                  ></i>
                  <span className="sr-only">Close modal</span>
                </button>
              </div>
              <div className="p-4 md:p-5 bg-slate-600">
                <form
                  className="space-y-4"
                  action="#"
                  onSubmit={handleSubmit(addComment) }
                >
                  <div>
                    <label
                      htmlFor="comment"
                      className="block mb-2 text-sm font-medium bg-slate-600 text-gray-900 dark:text-white"
                    >
                      Add Comment
                    </label>
                    <input
                      {...register("content")}
                      type="text"
                      id="comment"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                      placeholder=""
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="postid"
                      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    ></label>
                    <input
                      {...register("post")}
                      value={postId}
                      type="hidden"
                      id="postid"
                      placeholder="••••••••"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                  >
                    Add Comment
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

import { QueryClient, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";
import CreateComment from "./../CreateComment/CreateComment";
import Comment from "../comment/Comment";
import toast from "react-hot-toast";
import DeleteComment from "./../DeleteComment/DeleteComment";

export default function UserPostes({ id }) {
  const queryClint = useQueryClient();
  function getUserPostes() {
    return axios.get(`https://linked-posts.routemisr.com/users/${id}/posts`, {
      headers: {
        token: localStorage.getItem("userToken"),
      },
    });
  }

  let { data, isError, isLoading } = useQuery({
    queryKey: ["UserPostes"],
    queryFn: getUserPostes,
    select: (data) => data?.data?.posts,
  });

  if (isLoading) {
    return (
      <>
        <div className="loader-container">
          <span className="loader"></span>
        </div>
      </>
    );
  }

  function DeletePost(PostId) {
    // console.log(PostId);
    axios
      .delete(`https://linked-posts.routemisr.com/posts/${PostId}`, {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((res) => {
        if (res.data.message == "success") {
          toast.success("Post Deleted Successfully");
          queryClint.invalidateQueries({ queryKey: ["UserPostes"] });
          queryClint.invalidateQueries({ queryKey: ["comment"] });
        }
      })
      .catch((err) => {
        toast.error(err.response.data.error);
      });
  }

  console.log(data);

  return (
    <>
      {data?.map((post) => (
        <div
          key={post._id}
          className="w-full md:w-[60%] lg:w-[40%] rounded-md bg-slate-200 mx-auto p-4 mb-4 mt-4 "
        >
          <div className="flex justify-between">
            <div>
              {" "}
              <Link to={`/postdetails/${post.id} `}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <img
                      src={post.user.photo}
                      className="size-14 rounded-3xl"
                    />
                    <p>{post.user.name}</p>
                  </div>
                  <div className="text-xs text-[#333] me-32">{post.createdAt}</div>
                </div>
                <div>
                  {post.body && <h2 className="mb-4 ps-2 mt-4">{post.body}</h2>}
                  {post.image && (
                    <img src={post.image} className="w-full mx-9" alt={post.body} />
                  )}
                </div>
              </Link>
            </div>
            <div>
              {" "}
              <button
                onClick={() => {
                  DeletePost(post.id);
                }}
                className="cursor-pointer text-white m-3 py-3 ps-2 bg-gray-900 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5"
              >
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>

          <div>
            {post.comments.length > 0 && (
              <Comment comment={post?.comments?.[0]} showDelete={true} />
            )}
            <CreateComment postId={post._id} />
          </div>
        </div>
      ))}
    </>
  );
}

import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useParams } from 'react-router-dom';
import Comment from './../comment/Comment';
import CreateComment from '../CreateComment/CreateComment';
import DeleteComment from '../DeleteComment/DeleteComment';


const PostDetailes = () => {
  const queryclint = useQueryClient();

  let { id } = useParams();
  

  function getSinglePost() {
    return axios.get(`https://linked-posts.routemisr.com/posts/${id}`,
      {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
  }
  let { data, isError, isLoading, error } = useQuery({
  queryKey: ["getSinglePost"],
  queryFn: getSinglePost,
  select:(data)=>data?.data?.post

  })
  queryclint.invalidateQueries({ queryKey: ["Comment"] });
  if (isLoading) {
    return (
      <>
        <div className="loader-container">
          <span className="loader"></span>
        </div>
      </>
    );
  }
  
console.log(data);


  return (
    <>
      <div className="w-full md:w-[60%] lg:w-[40%] rounded-md bg-slate-200 mx-auto p-4 mb-4 mt-4 ">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src={data?.user.photo} className="size-14 rounded-3xl" />
            <p>{data?.user.name}</p>
          </div>
          <div className="text-xs text-[#333]">{data?.createdAt}</div>
        </div>

        {data?.body && <h2 className="mb-4 text-center mt-4">{data?.body}</h2>}
        {data?.image && (
          <img
            src={data?.image}
            className="w-full rounded-md mt-4"
            alt={data?.body}
          />
        )}
        <CreateComment postId={data?._id} />

        {data?.comments.map((comment) => (
          <Comment key={comment.id} comment={comment} showDelete={false} />
        ))}
      </div>
    </>
  );
}

export default PostDetailes;
import React from "react";
import DeleteComment from "../DeleteComment/DeleteComment";
import CreateComment from "../CreateComment/CreateComment";

const Comment = ({ comment, showDelete = true }) => {
  if (!comment) {
    return (
      <div className="text-gray-400 italic p-2">Comment not available.</div>
    );
  }

  const { commentCreator, createdAt, content, _id } = comment;

  return (
    <div className="bg-gray-900 border-2 rounded-2xl p-2 m-2 text-white">
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <img src={commentCreator?.photo} alt="" className="size-8 w-full" />
          <p>{commentCreator?.name}</p>
        </div>
        <span className="text-xs">{createdAt}</span>
      </div>
      <div className="flex justify-between items-center">
        <div className="content text-white mt-2 ps-2">{content}</div>
        {showDelete && <DeleteComment id={_id} />}
      </div>
    </div>
  );
};

export default Comment;

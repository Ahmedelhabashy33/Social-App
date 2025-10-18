import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import UserPostes from '../UserPostes/UserPostes';
import ChangePasswordModal from './../ChangePasswordModal/ChangePasswordModal';
import UploadProfilePhoto from '../UploadProfilePhoto/UploadProfilePhoto';
import CreatePost from '../CreatePost/CreatePost';
import DeleteComment from '../DeleteComment/DeleteComment';



export default function Profile() {
  function getUserData() {
    return axios.get(`https://linked-posts.routemisr.com/users/profile-data`, {
      headers: {
        token: localStorage.getItem("userToken"),
      },
    });
  }
  let { data, isError, isLoading } = useQuery({
    queryKey: ["userData"],
    queryFn: getUserData,
    select:(data)=>data?.data?.user,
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

console.log(data);

  return (
    <>
      <div className="w-full md:w-[80%] relative lg:w-[60%] mx-auto text-center border-2 border-slate-800 rounded-lg p-4 m-2">
        <img src={data?.photo} className="size-48 mx-auto rounded-full" />
        <p>Name : {data?.name}</p>
        <p>Email : {data?.email}</p>
        <p>Birthday : {data?.dateOfBirth}</p>
        <p>Gender : {data?.gender}</p>
        <div className="absolute top-2 right-4">
          <UploadProfilePhoto />
        </div>
        <div className="absolute bottom-2 right-4">
          <ChangePasswordModal />
        </div>
      </div>

      <CreatePost />
      <UserPostes id={data._id} />
    </>
  );
}

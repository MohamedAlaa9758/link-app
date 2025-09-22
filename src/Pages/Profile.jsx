import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import CreatPost from "../Components/CreatPost";
import { getAllUserPostsApi } from "../Services/postsServices";
import PostCard from "../Components/PostCard";
import LoadingScreen from "../Components/LoadingScreen";
import { AuthContext } from "../Context/AuthContext";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure, Image, Input } from "@heroui/react";
import { uploadPhotoApi } from "../Services/userService";
export default function Profile() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { userData, setUserData } = useContext(AuthContext);
  const [photo, setPhoto] = useState(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [photoUrl, setPhotoUrl] = useState(null);

  async function urlToFile(url) {
    if (!url) return;
    try {
      const response = await fetch(url);
      const data = await response.blob();
      const file = new File([data], "image.jpg", { type: data.type || "image/jpeg" });
      setPhoto(file);
    } catch (error) {
      console.error("Failed to convert URL to file:", error);
    }
  }
  function handleImage(e) {
    setPhoto(e.target.files[0]);
    setPhotoUrl(URL.createObjectURL(e.target.files[0]));
    e.target.value = "";
  }
  async function uploadPhoto() {
    setIsLoading(true);
    const formData = new FormData();
    if (photo) {
      formData.append("photo", photo);
    }
    const respones = await uploadPhotoApi(formData);
    if (respones.message) {
      await getUserPosts();
      setPhoto(null);
      // userData.photo = photoUrl;
      setUserData({ ...userData, photo: photoUrl });
      setPhotoUrl(null);
      onOpenChange(false);
    }
    setIsLoading(false);
  }
  // const userId = userData?._id;
  async function getUserPosts() {
    setIsLoading(true);
    const respones = await getAllUserPostsApi(userData?._id);
    setPosts(respones?.posts);
    setIsLoading(false);
  }
  useEffect(() => {
    if (userData?._id) {
      getUserPosts();
    }
    if (photoUrl) {
      urlToFile(photoUrl);
    }
  }, [userData, photoUrl]);

  return (
    <>
      <div>
        <div className="bg-gray-50 w-full rounded-md shadow-md h-40 py-3 px-3 mb-5  flex items-center  justify-between">
          <div className="flex  gap-4 items-center">
            {userData?.photo ? (
              <div className="relative rounded-full overflow-hidden">
                <Image width={120} height={120} src={userData?.photo} className=" rounded-full w-30 h-30 " alt={userData?.name} />

                <Button
                  onPress={onOpen}
                  variant="bordered"
                  radius="none"
                  className="absolute bottom-0 end-0 z-10 bg-gray-400 w-full  cursor-pointer hover:text-blue-800"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 ">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                    />
                  </svg>
                </Button>
                <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                  <ModalContent>
                    {(onClose) => (
                      <>
                        <ModalHeader className="flex flex-col gap-1">Change Profile Photo</ModalHeader>
                        <ModalBody>
                          <label className="cursor-pointer flex items-center gap-1 hover:text-blue-400">
                            <input type="file" className="hidden" onChange={handleImage} />
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="size-6 "
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                              />
                            </svg>
                            <span>Image</span>
                          </label>
                          {photoUrl && (
                            <div className="relative ">
                              <svg
                                onClick={() => {
                                  setPhotoUrl(""), setPhoto(null);
                                }}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="size-6 cursor-pointer absolute top-4 end-4"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                              </svg>

                              <img src={photoUrl} className="w-full " alt="" />
                            </div>
                          )}
                        </ModalBody>
                        <ModalFooter>
                          <Button color="danger" variant="light" onPress={onClose}>
                            Close
                          </Button>
                          <Button color="primary" disabled={photo == null} onPress={uploadPhoto} isLoading={isLoading}>
                            Save A New Profile
                          </Button>
                        </ModalFooter>
                      </>
                    )}
                  </ModalContent>
                </Modal>
              </div>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-7">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
              </svg>
            )}
            <div>
              <h2>Your Name : {userData?.name}</h2>
              <h2>Your Email : {userData?.email}</h2>
            </div>
          </div>
        </div>

        <div className="w-full sm:w-2/3 md:w-1/2  mx-auto">
          <CreatPost callback={getUserPosts} />

          {!isLoading && posts?.length == 0 && (
            <div className="bg-white w-full rounded-md shadow-md h-50 py-3 px-3 my-5  flex justify-center items-center text-2xl ">
              Not Shered Posts Yet
            </div>
          )}
          {isLoading && posts.length == 0 ? (
            <LoadingScreen />
          ) : (
            posts?.map((post) => <PostCard callback={getUserPosts} key={post.id} post={post} commentLimte={1} />)
          )}
        </div>
        {/* <div className="bg-white w-1/6 lg:w-1/5 rounded-md shadow-md h-30 py-3 px-3 m-5 sticky top-20 ">
          <UserData/>
        </div> */}
      </div>
    </>
  );
}

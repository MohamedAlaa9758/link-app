import { Button, Spinner } from "@heroui/react";
import { useEffect, useState } from "react";
import { creatPostApi, updatePostApi } from "../Services/postsServices";

export default function CreatPost({ callback, isUpdata, setIsUpdata, post }) {
  const [postBody, setPostBody] = useState(post?.body ?? "");
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(post?.image ?? null);
  const [loading, setLoading] = useState(false);
  async function urlToFile(url) {
    if (!url) return;
    try {
      const response = await fetch(url);
      const data = await response.blob();
      const file = new File([data], "image.jpg", { type: data.type || "image/jpeg" });
      setImage(file);
    } catch (error) {
      console.error("Failed to convert URL to file:", error);
    }
  }

  useEffect(() => {
    if (isUpdata && post?.image) {
      urlToFile(post.image);
    }
  }, [isUpdata, post?.image]);

  function handleImage(e) {
    setImage(e.target.files[0]);
    setImageUrl(URL.createObjectURL(e.target.files[0]));
    e.target.value = "";
  }
  async function creatPost(e) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    if (postBody) {
      formData.append("body", postBody);
    }
    if (image) {
      formData.append("image", image);
    }

    let respones;
    if (isUpdata) {
      respones = await updatePostApi(formData, post.id);
    } else {
      respones = await creatPostApi(formData);
    }
    if (respones.message) {
      await callback();
      setPostBody("");
      setImageUrl("");
      setImage(null);
    }
    if (isUpdata) {
      setIsUpdata(false);
      
    }
    setLoading(false);
  }
  return (
    <>
      <div className="relative">
        <form onSubmit={creatPost} className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 overflow-hidden">
          <textarea
            value={postBody}
            onChange={(e) => setPostBody(e.target.value)}
            name=""
            className="border w-full rounded-md resize-none p-2"
            placeholder="Creat New Post. ........."
            rows={4}
            id=""
          ></textarea>
          {imageUrl && (
            <div className="relative ">
              <svg
                onClick={() => {
                  setImageUrl(""), setImage(null);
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

              <img src={imageUrl} className="w-full " alt="" />
            </div>
          )}
          <div className="flex justify-between items-center py-1">
            <label className="cursor-pointer flex items-center gap-1 hover:text-blue-400">
              <input onChange={handleImage} type="file" className=" hidden" />
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>

              <span>image</span>
            </label>
            <div>
              {isUpdata && (
                <Button onPress={() => setIsUpdata(false)} className="me-1">
                  cancel
                </Button>
              )}
              <Button type="submit" color="primary">
                Post
              </Button>
            </div>
          </div>
        </form>
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200/50">
            <Spinner />
          </div>
        )}
      </div>
    </>
  );
}

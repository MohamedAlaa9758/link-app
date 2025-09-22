import axios from "axios";

export async function uploadPhotoApi(formData) {
  try {
    const { data } = await axios.put("https://linked-posts.routemisr.com/users/upload-photo", formData, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });

    // console.log(data);
    return data;
  } catch (err) {
    console.error("Upload error:", err.response?.data || err.message);
    return { error: err.response?.data || err.message };
  }
}



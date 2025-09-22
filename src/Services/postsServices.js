import axios from "axios";

export async function getAllPostsApi() {
  return axios.get("https://linked-posts.routemisr.com/posts", {
    headers: {
      token: localStorage.getItem("token"),
    },
    params: {
      limit: 20,
      sort: "-createdAt",
    },
  });
}
export async function getAllUserPostsApi(userId) {
  try {
    // const { data } = await axios.get(`https://linked-posts.routemisr.com/users//posts`, {
    const { data } = await axios.get(`https://linked-posts.routemisr.com/users/${userId}/posts`, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    // console.log(data);

    return data;
  } catch (err) {
    console.log(err);
  }
}
export async function getSinglePostApi(postId) {
  try {
    const { data } = await axios.get("https://linked-posts.routemisr.com/posts/" + postId, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });

    // console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}

export async function creatPostApi(formData) {
  try {
    const { data } = await axios.post("https://linked-posts.routemisr.com/posts", formData, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });

    // console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}
export async function updatePostApi(formData, postId) {
  try {
    const { data } = await axios.put("https://linked-posts.routemisr.com/posts/" + postId, formData, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });

    // console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}
export async function deletePostApi(postId) {
  try {
    const { data } = await axios.delete("https://linked-posts.routemisr.com/posts/" + postId, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });

    return data;
  } catch (err) {
    console.log(err);
  }
}

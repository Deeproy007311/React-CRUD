import axios from "axios";

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
});

// Get Method
export const getPosts = () => {
    return api.get("/posts");
}


// Delete Method
export const deletePosts = (id)=>{
    return api.delete(`/posts/${id}`)
}

// Post Method
export const createPost = (postData)=>{
    return api.post("/posts",postData)
}

// Update Method
export const updatePost = (id, postData)=>{
    return api.put(`/posts/${id}`, postData)
}
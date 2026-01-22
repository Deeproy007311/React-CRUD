import { useEffect, useState } from "react";
import { createPost, updatePost } from "../api/PostApi";

export const Form = ({ data, setData, updateData, setUpdateData }) => {

  const [addData, setAddData] = useState({
    title: "",
    body: ""
  });

  let isEmpty = Object.keys(updateData).length === 0;


  useEffect(() => {
    updateData && setAddData({
      title: updateData.title || "",
      body: updateData.body || "",
    })
  }, [updateData]);

  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setAddData((prevData) => {
      return {
        ...prevData,
        [name]: value
      }
    })
  }

  // Add Post Data
  const addPostData = async () => {
    const res = await createPost(addData)
    console.log("res", res);

    if (res.status === 201) {
      setData([...data, res.data]);
      setAddData({ title: "", body: "" });
    }
  }

  // Update Post Data
  const updatePostData = async () => {
    const res = await updatePost(updateData.id, addData);
    console.log("res", res);

    if (res.status === 200) {
      const updatedPosts = data.map((post) =>
        post.id === updateData.id ? res.data : post
      );
      setData(updatedPosts);
      setAddData({ title: "", body: "" });
      setUpdateData({});
    }
  }

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", addData);
    const action = e.nativeEvent.submitter.value;
    console.log("Action:", action);

    if(action === "Add Post"){
      addPostData();
    } else if(action === "Edit Post"){
      updatePostData();
    }
  }
  return (
    <div className="w-full flex justify-center px-6 mt-6">
      <form onSubmit={handleFormSubmit}
        className="w-full max-w-3xl bg-[#1a1a1c] border border-[#2a2a2d]
                   rounded-xl p-6
                   shadow-[0_6px_18px_rgba(0,0,0,0.45)]
                   flex flex-col sm:flex-row gap-4"
      >
        <input
          type="text"
          id="title"
          name="title"
          placeholder="Add Title"
          value={addData.title}
          onChange={handleInputChange}
          className="flex-1 px-4 py-3 rounded-lg
                     bg-[#0f0f10] text-white
                     border border-[#2a2a2d]
                     placeholder-gray-500
                     focus:outline-none focus:border-[#2d72fe]
                     transition"
        />

        <input
          type="text"
          id="body"
          name="body"
          placeholder="Add Post"
          value={addData.body}
          onChange={handleInputChange}
          className="flex-1 px-4 py-3 rounded-lg
                     bg-[#0f0f10] text-white
                     border border-[#2a2a2d]
                     placeholder-gray-500
                     focus:outline-none focus:border-[#2d72fe]
                     transition"
        />

        <button
          type="submit"
          className="px-6 py-3 rounded-lg
                     bg-[#2d72fe] text-white font-semibold
                     hover:bg-[#3c7eff]
                     active:scale-95
                     transition"
          value={isEmpty ? "Add Post" : "Edit Post"}
        >
          {isEmpty ? "Add Post" : "Edit Post"}
        </button>
      </form>
    </div>
  );
};

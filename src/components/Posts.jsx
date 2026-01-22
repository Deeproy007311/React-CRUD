import { useEffect, useState } from "react";
import { deletePosts, getPosts } from "../api/PostApi";
import { Form } from "./Form";

export const Posts = () => {
    const [data, setData] = useState([]);
    const [updateData, setUpdateData] = useState({});
    const getPostData = async () => {

        try {
            const res = await getPosts();
            console.log(res.data);
            setData(res.data);

        } catch (error) {
            console.log(error);


        }

    }


    useEffect(() => {
        getPostData();
    }, []);

    // Function to delete
    const handleDelete = async (id) => {
        try {
            const delRes = await deletePosts(id);
            if (delRes.status === 200) {
                const newUpdatedPosts = data.filter((curPost) => {
                    return curPost.id != id;
                })
                setData(newUpdatedPosts);
            } else {
                console.log("Failed to delete ", delRes.status);

            }


        } catch (error) {
            console.log(error);

        }

    }

    // Function to update
    const handleUpdate = (curElem)=> setUpdateData(curElem);


    return (
        <>


            {/* Whole page dark background */}
            <div className="min-h-screen bg-[#0f0f10]">

                {/* Heading */}
                <div className="w-full flex justify-center pt-10 pb-4">
                    <h2 className="text-4xl font-bold text-white tracking-wide">
                        Awesome Posts
                    </h2>
                </div>
                <div>
                    <Form data={data} setData={setData} updateData={updateData} setUpdateData={setUpdateData}/>
                </div>

                {/* Cards Section */}
                <section className="py-10 px-6">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {data.map((curElem) => {
                            const { id, body, title } = curElem;

                            return (
                                <li
                                    key={id}
                                    className="bg-[#1a1a1c] border border-[#2a2a2d] 
                                rounded-xl p-6 
                                shadow-[0_4px_12px_rgba(0,0,0,0.4)]
                                hover:shadow-[0_8px_20px_rgba(0,0,0,0.55)]
                                hover:border-[#3a3a3d]
                                transition-all duration-300"
                                >
                                    <p className="text-xl font-semibold text-white mb-2">
                                        {title}
                                    </p>

                                    <p className="text-gray-400 leading-relaxed mb-6">
                                        {body}
                                    </p>

                                    <div className="flex gap-3 mt-auto">
                                        <button className="px-4 py-2 rounded-lg 
                                        bg-[#2d72fe] 
                                        text-white font-medium
                                        hover:bg-[#3c7eff] active:scale-95 
                                        transition"
                                        onClick={()=> handleUpdate(curElem)}>
                                            Edit
                                        </button>

                                        <button className="px-4 py-2 rounded-lg 
                                        bg-red-600 
                                        text-white font-medium
                                        hover:bg-red-700 active:scale-95 
                                        transition"
                                            onClick={() => handleDelete(id)}>
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            </div>
        </>





    )
}
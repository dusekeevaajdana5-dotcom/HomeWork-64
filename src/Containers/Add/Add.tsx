import PostForm from "../../Components/PostForm/PostForm.tsx";
import {Typography} from "@mui/material";
import type {Post} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import {useNavigate} from "react-router-dom";

const Add = () => {

    const navigate = useNavigate();

    const addPost = async (post: Post) => {
       void await axiosApi.post("/posts.json", post);
       navigate("/");
    };

    return (
        <div className="m-3">
            <Typography variant={"h4"} sx={{mb: 2}}>Add new post</Typography>
            <PostForm onSubmit={addPost}/>
        </div>
    );
};

export default Add;
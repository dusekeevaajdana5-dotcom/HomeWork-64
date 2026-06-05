import { useParams } from "react-router-dom";
import {useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import type {PostApi} from "../../types.ts";
import {Button, Card, CardActions, CardContent} from "@mui/material";
import Typography from "@mui/material/Typography";


const Posts = () => {
    const currentDateTime = new Date().toLocaleString();
    const { id } = useParams<{ id: string }>();

    const [post, setPost] = useState<PostApi | null>(null);

    useEffect(() => {
        const fetchPost = async() => {
            const { data } = await axiosApi<PostApi>(`/posts/${id}.json`);
            setPost(data);
        };

      void  fetchPost();

    }, [id]);


    return post && (
        <Card sx={{ maxWidth: 500}}>
            <CardContent>
                <Typography gutterBottom sx={{ fontSize: 18}}>
                    {post.title}
                </Typography>
                <Typography variant="body2">
                    Created on : {currentDateTime}
                </Typography>
                <Typography gutterBottom sx={{ fontSize: 18}}>
                    {post.description}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small">Edit</Button>
                <Button size="small">Delete</Button>
            </CardActions>
        </Card>
    );
};

export default Posts;
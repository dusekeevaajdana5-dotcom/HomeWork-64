import {Grid} from "@mui/material";
import {useEffect, useState} from "react";
import type {PostApi, PostList} from "../../types.ts";
import axiosApi from "../../axiosApi.ts";
import HomeItem from "./HomeItem.tsx";


const Home = () => {
   const [posts, setPosts] = useState<PostApi[]>([]);

   useEffect(() => {
       const fetchMovies = async () => {
           const {data} = await axiosApi<PostList>('/posts.json');
           const postList: PostApi[] = Object.keys(data).map(key =>{
               return {
                   id: key,
                   title: data[key].title,
                   description: data[key].description,
               }
           });
           setPosts(postList);
       };


     void  fetchMovies();

   },[]);


    return (
        <Grid container spacing={3}>
            {posts.map((p) => (
            <Grid size={4} key={p.id}>
                <HomeItem id={p.id} posts={p} />
            </Grid>
            ))}
        </Grid>
    );
};

export default Home;
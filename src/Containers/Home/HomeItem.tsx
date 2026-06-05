import {Button, Card, CardActions, CardContent} from "@mui/material";
import Typography from '@mui/material/Typography';
import type {PostApi} from "../../types.ts";
import {useNavigate} from "react-router-dom";


interface Props {
    id: string;
    posts: PostApi;
}



const HomeItem = ({posts, id} : Props) => {
 const currentDateTime = new Date().toLocaleString();
 const navigate = useNavigate();
    return (
        <Card sx={{ minWidth: 275 }}>
            <CardContent>
                <Typography variant="body2">
                    Created on : {currentDateTime}
                </Typography>
                <Typography gutterBottom sx={{ fontSize: 18}}>
                    {posts.description}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small" onClick={() => { navigate(`/Posts/${id}`); }}>Read More</Button>
            </CardActions>
        </Card>
    );
};

export default HomeItem;
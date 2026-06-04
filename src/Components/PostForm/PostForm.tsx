import { type FormEvent } from "react";
import {Button, Stack, TextField} from "@mui/material";
import {type ChangeEvent, useState} from "react";
import type {Post} from "../../types.ts";

interface Props {
    onSubmit: (post: Post) => void;
}

const PostForm = ( {onSubmit}: Props) => {
    const [form, setForm] = useState<Post>({
        title:'',
        description:''
    });

    const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
       const { name, value } = e.target;
       setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        onSubmit(form);
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack spacing={3} sx={{width: "50%", margin: "0 auto"}}>
                <TextField
                    id="title"
                    label="Title"
                    variant="outlined"
                    name="title"
                    onChange={changeHandler}
                    value={form.title}

                />
                <TextField
                    multiline
                    id="description"
                    label="Description"
                    variant="outlined"
                    name="description"
                    rows={3}
                    onChange={changeHandler}
                    value={form.description}
                />
                <Button
                    variant="contained"
                    sx={{alignSelf: "center"}}
                    type="submit"
                >
                    Save
                </Button>
            </Stack>

        </form>
    );
};

export default PostForm;
export interface Post {
    title: string;
    description: string;
}

export interface PostApi extends Post {
    id: string;
}

export interface PostList {
    [id: string]: Post;
}

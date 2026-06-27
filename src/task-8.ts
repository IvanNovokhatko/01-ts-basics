import axios from "axios";

interface Post {
    id: number;
    title: string;
    body: string;
}

async function fetchPosts( ): Promise<Post[]> {
  const response = await axios.get<Post[]>(
    'https://jsonplaceholder.typicode.com/posts'
    );
    
    return response.data;
}
fetchPosts().then((posts) => {
  console.log(posts[0].title);
});
  
// Task:
// Install the axios library with the command npm i axios
// Create an interface Post that describes the post object with the following fields:
// id: number
// title: line
// body: line
// 3. Type axios.get to indicate that the API returns an array of posts.
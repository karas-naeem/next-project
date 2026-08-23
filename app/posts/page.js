import Link from "next/link";
import Post from "./post";

export default async function PostsPage()
{
    const request = await fetch(`https://dummyjson.com/posts`,{
        next:{
            revalidate:10
        }
    });

    const data = await request.json();

    const postsJSX = data.posts.map((data,i) => {
        return (
            <Link key={i} href={`/posts/${i+1}`}>
                <Post post={data}/>
            </Link>
    )})

    return (<>
    {postsJSX}
    </>);
}
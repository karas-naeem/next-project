import Post from "../post";

export default async function SearchPostsPage(posts)
{
    /* Promise */
    await new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, 2000);
    })

    /* Data */

    const param = await posts.params;
    const ID = await param.ID;
    const request = await fetch(`https://dummyjson.com/posts/${ID}`,{
        next:{
            revalidate:10
        }
    });    

    const data = await request.json();

    return (<div style={{
    }}>
    <h2 style={{
        margin:"2.5%"
    }}>Post Details</h2>
    {ID <= 251 ?<Post post={data}/> : <p style={{
        fontSize:"20px",
        margin:"2.5%"
    }}>That's post in not found or deleted</p>}
    </div>)
}
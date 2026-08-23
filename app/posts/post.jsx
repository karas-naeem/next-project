import { Suspense } from "react";

export default function Post({post})
{
    const fallbackJSX = (<>
        <div style={{
            margin:"5px auto",
            borderRadius:"5px",
            width:"95%",
            /* colors */ 
            background:"#FFF",
            color:"#000",
        }}>
            <h2>
                ###
            </h2>
            <p>
                ####
            </p>
        </div>        
    </>)
    return (    
        <Suspense fallback={
            fallbackJSX
        }>
            <div style={{
                        margin:"5px auto",
                        borderRadius:"5px",
                        width:"95%",
                        /* colors */ 
                        background:"#FFF",
                        color:"#000",
                    }}>
                <h2>
                    {post.title}
                </h2>
                <p>
                    {post.body}
                </p>
            </div>
        </Suspense>
    );
}
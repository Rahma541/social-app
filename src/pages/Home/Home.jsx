import React from 'react'
import PostsLists from '../../Components/Postes/PostsLists'
import CreatePostForm from '../../Components/Postes/CreatePostForm'


export default function Home() {
  return (
    <div>
<CreatePostForm queryKey={["user-posts"]} />
<PostsLists />
    </div>
  )
}

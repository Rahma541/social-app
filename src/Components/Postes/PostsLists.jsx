
import PostsCard from './PostsCard'
import Loader from '../shared/Loder/Loader';
import { Alert } from '@heroui/react';
import { useQuery } from '@tanstack/react-query';
import { getAllPosts } from '../Service/Post.service';
import { getUserPosts } from '../Service/Profil.Service';




export default function PostsLists({ isHome = true, userId }) {
  const { data, isLoading, error, isError, isFetching } = useQuery({
    queryKey: isHome ? ["all-posts"] : ["user-posts", userId],
    queryFn: isHome ? getAllPosts : () => getUserPosts(userId),
    select: (data) => data.data.data.posts,
  })
  console.log({ data, isLoading, error, isError, isFetching });

  // console.log("125" , userId);
  if (isLoading) {
    return (
      <Loader />
    )
  }
  if (isError) {
    return (
      <section className='p-20  '>
        <div className="w-full max-w-100 md:max-w-1/2 mx-auto space-y-4">
          <Alert color={"danger"} title={error.response ? error.response.data.error : error.message} /></div>
      </section>
    )
  };
  return (
    <section className='p-20  '>
      <div className="w-full max-w-100 md:max-w-1/2 mx-auto space-y-4">
        {data?.map((post) => <PostsCard key={post._id} post={post} isDetails={false} />)}
      </div>
    </section>


  )
}



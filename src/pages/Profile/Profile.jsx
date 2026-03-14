import { useContext } from "react";

import { useParams } from "react-router-dom";
import PostListing from '../../Components/Postes/PostsLists'
import CreatePostForm from '../../Components/Postes/CreatePostForm';
import { AuthContext } from "../../Context/AuthContext";
export default function Profile() {

  const { userId: LoggedUserId } = useContext(AuthContext);
  const { userId } = useParams();

  return (
    <>
      {/* Add Post */}
      {LoggedUserId == userId && (
        <CreatePostForm queryKey={["user-posts"]} />
      )}

      {/* Profile Info */}

      {/* Post Listing */}
      <PostListing isHome={false} userId={userId} />
    </>
  );
}





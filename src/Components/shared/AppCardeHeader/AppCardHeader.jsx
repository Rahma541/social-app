import { CardHeader, Image } from '@heroui/react'
import { BsThreeDots } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash } from "react-icons/fa";

export default function AppCardHeader({ user, isPost, onDelete, onUpdate, LoggedUserId }) {
  // console.log(userId);

  return (
    <div>
      <CardHeader className="flex justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image
            alt={user.name}
            height={isPost ? 70 : 40}
            radius="full"
            src={user.photo}
            width={isPost ? 70 : 40}
          />
          <div className="flex flex-col">
            <p className={`${isPost ? "text-lg  font-bold  " : "text-md"}capitalize`} ><Link to={`/profile/${user._id}`}>{user.name}</Link> </p>
            <p className="text-small text-default-500">{user.createdAt}</p>
          </div></div>

        {LoggedUserId === user._id && (
          <div className='flex gap-3'>
            <button
              onClick={onDelete}
              className="text-red-500 hover:text-red-700 cursor-pointer"
            >
              <FaTrash size={18} />
            </button>

            <button onClick={onUpdate} className="text-gray-500 hover:text-gray-700 cursor-pointer">
              <FaEdit />
            </button>
          </div>
        )}
      </CardHeader>
    </div>
  )
}

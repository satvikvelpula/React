import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useLike } from '../hooks/apiHooks';
import { useUserContext } from '../hooks/contextHooks';

const Likes = ({ item }) => {
  const { user } = useUserContext();
  const { 
    getLikeCountByMediaId,
    getLikeByUser,
    postLike,
    deleteLike 
  } = useLike();

  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);

  // fetch likes on mount
  useEffect(() => {
    const fetchLikes = async () => {
      const count = await getLikeCountByMediaId(item.media_id);
      setLikeCount(count);

      if (user) {
        const token = localStorage.getItem('token');
        const like = await getLikeByUser(item.media_id, token);
        setUserLike(like);
      }
    };

    fetchLikes();
  }, [item.media_id, user]);

  // handle click
  const handleLike = async () => {
    const token = localStorage.getItem('token');

    if (!user) return;

    try {
      if (userLike) {
        // remove like
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
        setLikeCount((prev) => prev - 1);
      } else {
        // add like
        await postLike(item.media_id, token);

        const like = await getLikeByUser(item.media_id, token);
        setUserLike(like);
        setLikeCount((prev) => prev + 1);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <button
        onClick={handleLike}
        disabled={!user}
        className={`px-3 py-1 rounded-md text-sm transition active:scale-95
          ${userLike 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-slate-700 hover:bg-slate-600 text-white'}
          ${!user && 'opacity-50 cursor-not-allowed'}
        `}
      >
        {userLike ? '♥ Liked' : '♡ Like'}
      </button>

      <span className="text-sm text-slate-400">
        {likeCount} likes
      </span>
    </div>
  );
};

Likes.propTypes = {
  item: PropTypes.object.isRequired,
};

export default Likes;

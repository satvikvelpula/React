import { useLocation, useNavigate } from 'react-router';
import { useParams } from 'react-router';
import { mediaArray } from '../data/media';



const Single = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();


  // Try state first, fallback to array lookup
  const item = state?.item || mediaArray.find(
    (media) => media.media_id === Number(id)
  );

  if (!item) {
    return <p>Item not found</p>;
  }

  const isVideo = item.media_type.startsWith('video');

  return (
<div className="max-w-3xl mx-auto flex flex-col gap-4">
  <h2 className="text-2xl font-semibold">{item.title}</h2>

  <p className="text-sm text-slate-400">
    Owner: <span className="text-slate-200">{item.username}</span>
  </p>

  <p className="text-slate-300">
    {item.description || 'No description'}
  </p>

  <div className="bg-slate-900 p-4 rounded-xl flex justify-center">
    {isVideo ? (
      <video className="max-h-[70vh] rounded-lg" controls>
        <source src={item.filename} type={item.media_type} />
      </video>
    ) : (
      <img
        src={item.filename}
        alt={item.title}
        className="max-h-[70vh] object-contain rounded-lg border border-slate-700"
      />
    )}
  </div>

  <button
    onClick={() => navigate(-1)}
    className="self-start mt-4 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-md text-sm transition active:scale-95"
  >
    ← Go back
  </button>
</div>

  );
};

export default Single;
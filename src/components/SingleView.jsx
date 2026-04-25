import PropTypes from 'prop-types';
import Likes from '../components/Likes';


const SingleView = ({ item, setSelectedItem }) => {
  if (!item) return null;

  const isVideo = item.media_type.startsWith('video');

  return (

    <dialog
  open
  className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
  w-[90%] max-w-2xl p-6 rounded-2xl 
  bg-slate-900 text-slate-200 
  shadow-2xl border border-slate-800 
  backdrop:bg-black/70 space-y-4"
>
  <h2 className="text-xl font-semibold">{item.title}</h2>

  <p className="text-sm text-slate-400">
    Owner: <span className="text-slate-200">{item.username}</span>
  </p>

  <p className="text-slate-300">
    {item.description || 'No description'}
  </p>

  <Likes item={item} />

  <div className="flex justify-center">
    {isVideo ? (
      <video className="max-h-[60vh] rounded-lg" controls>
        <source src={item.filename} type={item.media_type} />
      </video>
    ) : (
      <img
        src={item.filename}
        alt={item.title}
        className="max-h-[60vh] object-contain rounded-lg border border-slate-700"
      />
    )}
  </div>

  <button
    onClick={() => setSelectedItem(null)}
    className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-md transition active:scale-95"
  >
    Close
  </button>
</dialog>

    
  );
};

SingleView.propTypes = {
  item: PropTypes.object,
  setSelectedItem: PropTypes.func.isRequired,
};

export default SingleView;

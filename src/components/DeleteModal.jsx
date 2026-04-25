import PropTypes from 'prop-types';
import { useMedia } from '../hooks/apiHooks';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DeleteModal = ({ item, setDeleteItem, setMediaArray }) => {
  const { deleteMedia } = useMedia();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (loading) return;
  
    try {
      setLoading(true);
  
      const token = localStorage.getItem('token');
  
      await deleteMedia(item.media_id, token);
  
      setMediaArray((prev) =>
        prev.filter((m) => m.media_id !== item.media_id)
      );
  
      setDeleteItem(null);
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <dialog
      open
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50
      w-[90%] max-w-md p-6 rounded-2xl 
      bg-slate-900 text-slate-200 
      shadow-2xl border border-slate-800 
      backdrop:bg-black/70 space-y-4"
    >
      <h2 className="text-lg font-semibold">
        Delete "{item.title}"?
      </h2>

      <p className="text-sm text-slate-400">
        This action cannot be undone.
      </p>

      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={() => setDeleteItem(null)}
          className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-md text-sm"
        >
          Cancel
        </button>

        <button
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-sm disabled:opacity-50"
            >
            {loading ? "Deleting..." : "Delete"}
        </button>
      </div>
    </dialog>
  );
};

DeleteModal.propTypes = {
  item: PropTypes.object,
  setDeleteItem: PropTypes.func.isRequired,
};

export default DeleteModal;
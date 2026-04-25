import PropTypes from 'prop-types';
import { useState } from 'react';
import { useMedia } from '../hooks/apiHooks';
import { useNavigate } from 'react-router-dom';

const ModifyModal = ({ item, setModifyItem, setMediaArray }) => {
  const { modifyMedia } = useMedia();
  const [loading, setLoading] = useState(false);

  const [inputs, setInputs] = useState({
    title: item.title,
    description: item.description || '',
  });

  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setInputs({
      ...inputs,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
    setLoading(true);
      setError(null);

      const token = localStorage.getItem('token');

      const result = await modifyMedia(
        item.media_id,  
        inputs,
        token
      );

      setMediaArray((prev) =>
        prev.map((m) =>
          m.media_id === item.media_id
            ? { ...m, ...inputs }
            : m
        )
      );

      if (!result) {
        throw new Error('Modify failed');
      }

      setModifyItem(null);
    } catch (err) {
      console.log(err.message);
      setError(err.message || 'Update failed');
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
        Edit Media
      </h2>

      {error && (
        <p className="bg-red-500/10 border border-red-500/30 text-red-400 p-2 rounded-md text-sm text-center">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* TITLE */}
        <div className="flex flex-col gap-1">
          <label className="text-sm text-slate-400">Title</label>
          <input
            name="title"
            value={inputs.title}
            onChange={handleChange}
            className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* DESCRIPTION */}
        <div className="flex flex-col gap-1">
          <label className="text-sm text-slate-400">Description</label>
          <textarea
            name="description"
            rows="3"
            value={inputs.description}
            onChange={handleChange}
            className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex justify-end gap-2 mt-4">
          <button
            type="button"
            onClick={() => setModifyItem(null)}
            className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-md text-sm"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-md text-sm"
          >

            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </dialog>
  );
};

ModifyModal.propTypes = {
  item: PropTypes.object,
  setModifyItem: PropTypes.func.isRequired,
};

export default ModifyModal;

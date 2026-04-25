import PropTypes from 'prop-types';
import { Link } from 'react-router';
import { useUserContext } from '../hooks/contextHooks';
import { useMedia } from '../hooks/apiHooks';
import { useNavigate } from 'react-router-dom';


const MediaRow = ({ item, setSelectedItem, setDeleteItem, setModifyItem, isModalOpen }) => {

  const { user } = useUserContext();

  const isOwner = user && user.user_id === item.user_id;
  const isAdmin = user && user.level_name === 'Admin'; // adjust if your API differs


  {/*
        return (
      <tr>
        <td>
          <img src={item.thumbnail} alt={item.title} className="w-[90px] h-[60px] object-cover rounded-md border border-slate-700"/>
        </td>
        <td>{item.title}</td>
        <td>{item.username}</td>
        <td>{item.description}</td>
        <td>{new Date(item.created_at).toLocaleString('fi-FI')}</td>
        <td>{item.filesize}</td>
        <td>{item.media_type}</td>
        <td>
        <Link to={`/single/${item.media_id}`} state={{ item }} className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-md text-sm transition active:scale-95">Show</Link>
        </td>
      </tr>
    );
    */ }

    return (
      <tr className="border-t border-slate-800 hover:bg-slate-800/60 transition">
        <td className="p-3">
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-[90px] h-[60px] object-cover rounded-lg border border-slate-700"
          />
        </td>
    
        <td className="p-3">{item.title}</td>
    
        <td className="p-3 text-slate-300">{item.username}</td>
    
        <td className="p-3 text-slate-400 max-w-[300px] truncate">
          {item.description}
        </td>
    
        <td className="p-3">
          {new Date(item.created_at).toLocaleString('fi-FI')}
        </td>
    
        <td className="p-3">{item.filesize}</td>
    
        <td className="p-3">{item.media_type}</td>

        <td className="p-3">
          <div className="flex gap-2">
            {/* Preview (modal) */}
            <button
                disabled={isModalOpen}
                onClick={() => setSelectedItem(item)}
                className={`bg-slate-700 px-3 py-1 rounded-md text-sm transition active:scale-95
                  ${isModalOpen ? "opacity-50 cursor-not-allowed" : "hover:bg-slate-600 text-white"}
                `}
              >
                Preview
            </button>

            {/* Open (route) */}
            <Link
              to={`/single/${item.media_id}`}
              state={{ item }}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-md text-sm transition active:scale-95"
            >
              Open
            </Link>

            {user && (isOwner || isAdmin) && (
                <>
                  <button
                    disabled={isModalOpen}
                    onClick={() => setModifyItem(item)}
                    className={`bg-yellow-500 px-3 py-1 rounded-md text-sm transition active:scale-95
                      ${isModalOpen ? "opacity-50 cursor-not-allowed" : "hover:bg-yellow-600 text-white"}
                    `}
                  >
                    Modify
                  </button>

                  <button
                    disabled={isModalOpen}
                    onClick={() => setDeleteItem(item)}
                    className={`bg-red-500 px-3 py-1 rounded-md text-sm transition active:scale-95
                      ${isModalOpen ? "opacity-50 cursor-not-allowed" : "hover:bg-red-600 text-white"}
                    `}
                  >
                    Delete
                  </button>
                </>
              )}
          </div>
        </td>


        {/*

        <td className="p-3">
          <Link
            to={`/single/${item.media_id}`}
            state={{ item }}
            className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-md text-sm transition active:scale-95"
          >
            Show
          </Link>
        </td>

        */}
    
      </tr>
    );
    

  };  

  
MediaRow.propTypes = {
  item: PropTypes.shape({
    media_id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    thumbnail: PropTypes.string.isRequired,
    created_at: PropTypes.string.isRequired,
    filesize: PropTypes.number.isRequired,
    media_type: PropTypes.string.isRequired,
  }).isRequired,
};

export default MediaRow;

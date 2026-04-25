import MediaRow from '../components/MediaRow';
import SingleView from '../components/SingleView';
import { useState } from 'react';
import { useEffect } from 'react';
import { useMedia } from '../hooks/apiHooks';
import ModifyModal from '../components/ModifyModal';
import DeleteModal from '../components/DeleteModal';


  const Home = () => {
    const [selectedItem, setSelectedItem] = useState(null);
    const [deleteItem, setDeleteItem] = useState(null);
    const [modifyItem, setModifyItem] = useState(null);
    const { mediaArray, setMediaArray, getMedia } = useMedia();
    const isModalOpen = deleteItem || modifyItem;

    useEffect(() => {
      getMedia();
    }, []);

  
    return (
      <>
        <h2>My Media</h2>
  
        {selectedItem && (
          <SingleView
            item={selectedItem}
            setSelectedItem={setSelectedItem}
          />
        )}

        {deleteItem && (
          <DeleteModal
            item={deleteItem}
            setDeleteItem={setDeleteItem}
            setMediaArray={setMediaArray}
          />
        )}

        {modifyItem && (
          <ModifyModal
            item={modifyItem}
            setModifyItem={setModifyItem}
            setMediaArray={setMediaArray}
          />
        )}
  
      <div className="overflow-x-auto">
        <table className="min-w-[900px] mt-5 bg-slate-900 rounded-xl overflow-hidden shadow-lg">
          <thead>
            <tr className="
                border-t border-slate-800 
                hover:bg-slate-800/60 transition
                [&>th]:p-3 
                [&>th]:text-sm 
                [&>th]:uppercase 
                [&>th]:tracking-wide 
                [&>th]:text-left">
              <th>Thumbnail</th>
              <th>Title</th>
              <th>Owner</th>
              <th>Description</th>
              <th>Created</th>
              <th>Size</th>
              <th>Type</th>
              <th>View</th>
            </tr>
          </thead>
          <tbody>
            {mediaArray.map((item) => (
              <MediaRow
                key={item.media_id}
                item={item}
                setSelectedItem={setSelectedItem}
                setDeleteItem={setDeleteItem}
                setModifyItem={setModifyItem}
                isModalOpen={isModalOpen}
              />
            ))}
          </tbody>
        </table>
        </div>
      </>
      
    );
  };
  
  export default Home;
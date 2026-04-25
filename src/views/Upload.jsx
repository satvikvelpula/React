import { useState } from 'react';
import { useFile } from '../hooks/apiHooks';
import { useMedia } from '../hooks/apiHooks';
import { useNavigate } from 'react-router-dom';
import useForm from '../hooks/formHooks';

const Upload = () => {
  const { postFile } = useFile();
  const { postMedia } = useMedia();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);


  const initValues = {
    title: '',
    description: '',
  };

  const doUpload = async () => {
    try {
      setError(null); // reset previous errors
  
      const token = localStorage.getItem('token');
  
      const fileResult = await postFile(file, token);
  
      if (!fileResult?.data) {
        throw new Error('File upload failed');
      }
  
      const mediaResult = await postMedia(fileResult, inputs, token);
  
      if (!mediaResult) {
        throw new Error('Media creation failed');
      }
  
      console.log('Media created:', mediaResult);
  
      navigate('/');
    } catch (e) {
      console.log(e.message);
      setError(e.message || 'Upload failed');
    }
  };
  
  

  const { inputs, handleInputChange, handleSubmit } =
    useForm(doUpload, initValues);

  const handleFileChange = (evt) => {
    const selectedFile = evt.target.files[0];
    setFile(selectedFile);
  };

  return (
    <>
      <div className="max-w-md mx-auto mt-16 p-8 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur flex flex-col gap-4">
        <h1 className="text-2xl font-semibold text-center text-slate-200">Upload</h1>
    
        {error && <p className="bg-red-500/10 border border-red-500/30 text-red-400 p-2 rounded-md text-sm text-center">{error}</p>}
    
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <div className="flex flex-col gap-1">
            <label className="text-sm text-slate-400">Title</label>
            <input
              name="title"
              type="text"
              onChange={handleInputChange}
              className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
    
          <div className="flex flex-col gap-1">
            <label className="text-sm text-slate-400">Description</label>
            <textarea
              name="description"
              rows="4"
              onChange={handleInputChange}
              className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm text-slate-400">File</label>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleFileChange}
              className="text-sm text-slate-400 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:bg-slate-700 file:text-white hover:file:bg-slate-600"
            />
          </div>

    
          <div className="flex justify-center mt-2">
              <img
                src={
                  file
                    ? URL.createObjectURL(file)
                    : 'https://placehold.co/200?text=Preview'
                }
                alt="preview"
                className="w-48 h-32 object-cover rounded-lg border border-slate-700"
              />
          </div>
    
          <button
            type="submit"
            disabled={!file || inputs.title.length < 3}
            className="mt-2 bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-md font-medium transition active:scale-95 disabled:opacity-50"
          >
            Upload
          </button>
        </form>
      </div>
    </>
  );
  
};

export default Upload;
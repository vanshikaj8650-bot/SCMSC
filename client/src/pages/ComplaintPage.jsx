
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';


// const ComplaintPage = () => {
//   const navigate = useNavigate();

//   const [city, setCity] = useState('');
//   const [state, setState] = useState('');
//   const [address, setAddress] = useState('');
//   const [image, setImage] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('');

//     // Check image size (maximum 5 MB)
//     if (image && image.size > 5 * 1024 * 1024) {
//       setMessage('Image must be smaller than 5 MB.');
//       return;
//     }

//     const token = localStorage.getItem('token');

//     if (!token) {
//       setMessage('Please login first.');
//       return;
//     }

//     try {
//       setLoading(true);

//       let imageBase64 = null;

//       if (image) {
//         imageBase64 = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.readAsDataURL(image);
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//         });
//       }

//       const response = await fetch('http://localhost:5000/api/complaint', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           token: token
//         },
//         body: JSON.stringify({
//           city,
//           state,
//           address,
//           image: imageBase64
//         })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setMessage('Complaint submitted successfully!');
//         setCity('');
//         setState('');
//         setAddress('');
//         setImage(null);
//         document.getElementById('complaint-image').value = '';
//         //   } else {
//         //     setMessage(data.message || 'Failed to submit complaint.');
//         //   }
//       } else {
//         console.log("Server error details:", data);

//         setMessage(
//           `${data.message || 'Failed to submit complaint.'} ${data.error || ''}`
//         );
//       }
//     } catch (error) {
//       console.error('Complaint submission error:', error);
//       setMessage('Unable to connect to the server.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
//       <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-2">
//           Submit a Complaint
//         </h1>

//         <p className="text-gray-500 mb-6">
//           Report a civic issue in your city.
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div>
//             <label className="block font-medium mb-2">City</label>
//             <input
//               type="text"
//               value={city}
//               onChange={(e) => setCity(e.target.value)}
//               required
//               className="w-full border rounded-lg p-3"
//               placeholder="Enter your city"
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-2">State</label>
//             <input
//               type="text"
//               value={state}
//               onChange={(e) => setState(e.target.value)}
//               required
//               className="w-full border rounded-lg p-3"
//               placeholder="Enter your state"
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-2">Full Address</label>
//             <textarea
//               value={address}
//               onChange={(e) => setAddress(e.target.value)}
//               required
//               rows="3"
//               className="w-full border rounded-lg p-3"
//               placeholder="Describe the exact location of the issue"
//             />
//           </div>

//           <div>
//             <label className="block font-medium mb-2">
//               Upload Image (Optional)
//             </label>
//             <input
//               id="complaint-image"
//               type="file"
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files[0] || null)}
//               className="w-full border rounded-lg p-3"
//             />
//           </div>

//           {message && (
//             <p className="text-sm font-medium text-blue-700">
//               {message}
//             </p>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50"
//           >
//             {loading ? 'Submitting...' : 'Submit Complaint'}
//           </button>
//           <button
//             type="button"
//             onClick={() => navigate('/profile')}
//             className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 rounded-lg"
//           >
//             Back to Profile
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ComplaintPage;




import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ComplaintPage = () => {
  const navigate = useNavigate();

  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (image && image.size > 5 * 1024 * 1024) {
      setMessage('Image must be smaller than 5 MB.');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      setMessage('Please login first.');
      return;
    }

    try {
      setLoading(true);

      let imageBase64 = null;

      if (image) {
        imageBase64 = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(image);
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
        });
      }

      const response = await fetch('http://localhost:5000/api/complaint', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          token: token
        },
        body: JSON.stringify({
          city,
          state,
          address,
          description,
          image: imageBase64
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Complaint submitted successfully!');
        setCity('');
        setState('');
        setAddress('');
        setDescription('');
        setImage(null);

        document.getElementById('complaint-image').value = '';
      } else {
        console.log('Server error details:', data);
        setMessage(data.message || 'Failed to submit complaint.');
      }

    } catch (error) {
      console.error('Complaint submission error:', error);
      setMessage('Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Submit a Complaint
        </h1>

        <p className="text-gray-500 mb-6">
          Report a civic issue in your city.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block font-medium mb-2">City</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              className="w-full border rounded-lg p-3"
              placeholder="Enter your city"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">State</label>
            <input
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              required
              className="w-full border rounded-lg p-3"
              placeholder="Enter your state"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Full Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              rows="3"
              className="w-full border rounded-lg p-3"
              placeholder="Enter the exact location of the issue"
            />
          </div>

          {/* NEW: Complaint Description */}
          <div>
            <label className="block font-medium mb-2">
              Complaint Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              minLength={10}
              maxLength={2000}
              rows="4"
              className="w-full border rounded-lg p-3"
              placeholder="Explain the problem in detail. For example: Garbage has been accumulating near my house for several days."
            />
            <p className="text-xs text-gray-500 mt-1">
              Describe the problem clearly.
            </p>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Upload Image (Optional)
            </label>
            <input
              id="complaint-image"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0] || null)}
              className="w-full border rounded-lg p-3"
            />
          </div>

          {message && (
            <p className="text-sm font-medium text-blue-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 rounded-lg"
          >
            Back to Profile
          </button>

        </form>
      </div>
    </div>
  );
};

export default ComplaintPage;

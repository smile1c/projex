"use client"

import { db, imageDB } from '../firebaseCongfig';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import React, { useState } from 'react';
import { v4 } from 'uuid';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
async function addDataToFirestore(name, email, message, imageUrl) {
  try {
    const docRef = await addDoc(collection(db, 'messages'), {
      name: name,
      email: email,
      message: message,
      imageUrl: imageUrl 
    });
    console.log('Document written with ID: ', docRef.id);
    return true;
  } catch (error) {
    console.error('Error adding document', error);
    return false;
  }
}

export default function Add() {
  const router = useRouter()
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [image, setImage] = useState(null); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(image);
    const imgRef = ref(imageDB, `image/${v4()}-${image.name}`); 
    const imageSnapshot = await uploadBytes(imgRef, image);

    const imageUrl = await getDownloadURL(imageSnapshot.ref);

    const added = await addDataToFirestore(name, email, message, imageUrl); 

    if (added) {
      setName('');
      setEmail('');
      setMessage('');
      setImage(null); 
      router.push('/')
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-[#cfc3d5]">
      <h1 className="font_title text-[#591a65] text-5xl font-bold m-10">
        Add Information
      </h1>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-[#83289f] shadow-md rounded-lg">
        <div className="mb-4">
          <label htmlFor="name" className="font_title block text-white font-bold mb-2">
            N a m e :
          </label>
          <input
            type="text"
            id="name"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="font_title block text-white font-bold mb-2">
            C o n t r a c k:
          </label>
          <input
            type="text"
            id="email"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="font_title block text-white font-bold mb-2">
            I m a g e:
          </label>
          <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="font_title block text-white font-bold mb-2">
            M e s s a g e :
          </label>
          <textarea
            rows={5}
            id="message"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
        </div>

        <div className='flex gap-3'>
          <Link
            href="/"
            className="font_title bg-[#591a65] inline-block hover:bg-[#27b92a] text-white font-bold py-2 px-4 rounded-lg"
          >
            Back
          </Link>
          <button
            type="submit"
            className="font_title bg-[#591a65] inline-block hover:bg-[#27b92a] text-white font-bold py-2 px-4 rounded-lg"
          >
            Add
          </button>
          
        </div>



      </form>
    </main>
  );
}

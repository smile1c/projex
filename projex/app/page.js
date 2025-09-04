"use client"

import React from 'react'
import Link from 'next/link'
import { useState, useEffect } from 'react';
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { db } from './firebaseCongfig'; // ใช้ path 
import { tailChase } from 'ldrs'

export default function page() {
  const [getdata, setData] = useState([]);
  const [loading, setLoading] = useState(true)
  tailChase.register()

  useEffect(() => {
    fetchData()
  }, []);

  const fetchData = async () => {
    try {
      const query = await getDocs(collection(db, "messages"))
      const data = []
      query.forEach((doc) => {
        console.log(doc)
        const fields = doc._document.data.value.mapValue.fields
        fields.id = { stringValue: doc._key.path.segments[6] }
        data.push(fields)
      })
      console.log(data)
      setData(data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const deleteData = async (docId) => {
    try {
      await deleteDoc(doc(db, "messages", docId));
      setData(getdata.filter(item => item.id !== docId));
      fetchData();
      console.log("Document successfully deleted!");
    } catch (error) {
      console.error("Error removing document: ", error);
    }
  }

  return (
    (
      <main className="flex min-h-screen flex-col items-center p-24 bg-[#cfc3d5]">
        <div className='border rounded-2xl shadow-md p-12'>
        <h1 className="rounded-2xl font_title block text-[#591a65] text-5xl font-bold m-10">
          Missing Person
        </h1>
        <>
          <div className='flex justify-center items-start gap-6 flex-wrap mb-12 mt-28'>
            {loading && (
              <l-tail-chase
                size="40"
                speed="1.75"
                color="#27b92a"
              ></l-tail-chase>
            )}
            {getdata?.map((result, index) => (
              <div className='font_title rounded-2xl shadow-md overflow-hidden text-[#591a65]' key={index}>
                <img className='w-[500px] h-[500px] object-cover object-top' src={result.imageUrl.stringValue} />
                <div className='p-3'>
                  <p>Name: {result.name.stringValue}</p>
                  <p>Contrack: {result.email.stringValue}</p>
                  <p>Message: {result.message.stringValue}</p>
                  <div
                    onClick={() => deleteData(result.id.stringValue)}
                    className="font_title bg-[#591a65] inline-block hover:bg-[#27b92a] text-white font-bold py-2 px-4 rounded-lg"
                  >
                    Deleted
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className='pt-4 pb-4 w-full h-full flex gap-3 justify-center items-center'>
            <Link
              href="/add"
              className="font_title bg-[#591a65] inline-block hover:bg-[#27b92a] text-white font-bold py-2 px-4 rounded-lg"
            >
              AddData
            </Link>
          </div>
          
        </>
        </div>
      </main>
    )

  )
}

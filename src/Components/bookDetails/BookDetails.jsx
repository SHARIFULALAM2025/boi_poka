import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDB } from '../utility/Utility';
//
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)
//


const BookDetails = () => {
    const { id } =useParams()


    const CardData =useLoaderData()
    const singleBook = CardData.find(book => book.bookId === parseInt(id))
    const {
      bookName,
      image,
      review,
      author,
      tags,
      totalPages,
      publisher,
      yearOfPublishing,
      rating,
    } = singleBook
  const handelMarkAsRead = (id) => {
    addToStoreDB(id)
    MySwal.fire({
      title: 'Good job!',
      text: 'You clicked the button!',
      icon: 'success',
    })

}

    return (
      <div className="flex justify-around gap-8  bg-base-200 ">
        <div className=" ">
          <img src={image} className=" rounded-lg shadow-2xl" />
        </div>
        <div className="space-y-5">
          <h1 className="text-5xl font-bold">{bookName}</h1>
          <h1 className="text-2xl font-bold">{author}</h1>
          <h1 className="">{author}</h1>

          <p className="py-6">{review}</p>
          <div className="space-x-6">
            <span className="">tags</span>
            <button className="">{tags[0]}</button>
            <button className="">{tags[1]}</button>
          </div>
          <div className="space-y-4">
            <h1 className="">Number of pages:{totalPages}</h1>
            <h1 className="">publisher:{publisher}</h1>
            <h1 className="">year Of Publishing:{yearOfPublishing}</h1>
            <h1 className="">Rating:{rating}</h1>
          </div>
          <div className="space-x-3">
            <button onClick={()=>handelMarkAsRead(id)} className="btn btn-primary">
              Read
            </button>
            <button className="btn btn-primary">Wishlist</button>
          </div>
        </div>
      </div>
    )
};

export default BookDetails;
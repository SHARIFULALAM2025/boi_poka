import React from 'react';
import { IoMdStarOutline } from 'react-icons/io'
import { Link } from 'react-router';

const Book = ({ singleBook }) => {
    const {
      image,
      tags,
      bookName,
      bookId,
      author,
      category,
      rating,
      totalPages,
    } = singleBook



    return (
      <Link to={`/bookDetails/${bookId}`}>
        <div className="card bg-base-100 border p-3   shadow-sm">
          <figure className="p-12 bg-[#F3F3F3]">
            <img
              src={image}
              alt="Shoes"
              className="rounded-xl h-[12.375rem] w-[9.375rem]"
            />
          </figure>
          <div className="card-actions">
            <button className="btn bg-gray-200 text-black">{tags[0]}</button>
            <button className="btn bg-gray-200 text-black">{tags[1]}</button>
          </div>
          <div className="card-body items-center text-center">
            <h2 className="card-title">{bookName}</h2>
            <p>{author}</p>
            <p className="">Number of pages:{totalPages}</p>
          </div>
          <div className="flex justify-between">
            <div className="">
              {' '}
              <button className="btn">{category}</button>
            </div>
            <div className="flex gap-2 items-center">
              <span className="">{rating}</span>
              <br></br>
              <IoMdStarOutline className="w-6 h-6"></IoMdStarOutline>
            </div>
          </div>
        </div>
      </Link>
    )
}

export default Book;
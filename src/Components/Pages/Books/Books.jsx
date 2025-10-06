import React, { Suspense } from 'react';
import Book from './Book';

const Books = ({ bookData }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-center mb-4"> books</h2>
      <Suspense fallback={<p>Loading .....</p>}></Suspense>
      <div className="grid grid-cols-3 gap-6">
        {bookData.map((singleBook) => (
          <Book key={singleBook.bookId} singleBook={singleBook}></Book>
        ))}
      </div>
    </div>
  )
}

export default Books;
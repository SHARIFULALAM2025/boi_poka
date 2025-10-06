import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import 'react-tabs/style/react-tabs.css'
import { getStoreBook } from '../utility/Utility'
import Book from '../Pages/Books/Book'
//

//
const ReadList = () => {
  const [readList, setReadList] = useState([])
  const [sort, setSort] = useState('')
  console.log(readList)

  const data = useLoaderData()

  useEffect(() => {
    const storedBookData = getStoreBook()
    const convertedData = storedBookData.map((book) => parseInt(book))

    const myReadList = data.filter((book) =>
      convertedData.includes(book.bookId)
    )
    setReadList(myReadList)
  }, [])
  const handelSort = (type) => {
    setSort(type)
    if (type === 'pages') {
      const sortByPages = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      )
      setReadList(sortByPages)
    }
    if (type === 'rating') {
      const sortByRating = [...readList].sort(
        (a, b) => a.rating - b.rating,

        )
         setReadList(sortByRating)
    }
  }
  return (
    <div>
      <div className="flex justify-center items-center">
        <details className="dropdown">
          <summary className="btn m-1">sort By: {sort ? sort : ''}</summary>
          <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li>
              <a onClick={() => handelSort('pages')}>pages</a>
            </li>
            <li>
              <a onClick={() => handelSort('rating')}>rating</a>
            </li>
          </ul>
        </details>
      </div>
      <Tabs>
        <TabList>
          <Tab>read book list</Tab>
          <Tab>my wish book</Tab>
        </TabList>

        <TabPanel>
          <h2>book i read{readList.length}</h2>
          <div className="grid grid-cols-3">
            {readList.map((book) => (
              <Book key={book.bookId} singleBook={book}></Book>
            ))}
          </div>
        </TabPanel>
        <TabPanel>
          <h2>my wish book</h2>
        </TabPanel>
      </Tabs>
    </div>
  )
}

export default ReadList

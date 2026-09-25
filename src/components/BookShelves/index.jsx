import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BsSearch, BsFillStarFill } from 'react-icons/bs'
import { FiGrid, FiBookOpen, FiCheckCircle, FiBookmark, FiX, FiBook } from 'react-icons/fi'
import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'
import Loader from '../Loader'
import './index.css'

const bookshelvesList = [
  {
    id: '22526c8e-680e-4419-a041-b05cc239ece4',
    value: 'ALL',
    label: 'All',
  },
  {
    id: '37e09397-fab2-46f4-9b9a-66b2324b2e22',
    value: 'READ',
    label: 'Read',
  },
  {
    id: '2ab42512-3d05-4fba-8191-5122175b154e',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: '361d5fd4-9ea1-4e0c-bd47-da2682a5b7c8',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

const getShelfIcon = shelfValue => {
  switch (shelfValue) {
    case 'ALL':
      return <FiGrid className="shelf-tab-icon" />
    case 'READ':
      return <FiCheckCircle className="shelf-tab-icon" />
    case 'CURRENTLY_READING':
      return <FiBookOpen className="shelf-tab-icon" />
    case 'WANT_TO_READ':
      return <FiBookmark className="shelf-tab-icon" />
    default:
      return <FiBook className="shelf-tab-icon" />
  }
}

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookShelves = () => {
  const [booksList, setBooksList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.inProgress)
  const [activeShelf, setActiveShelf] = useState(bookshelvesList[0].value)
  const [activeShelfLabel, setActiveShelfLabel] = useState(bookshelvesList[0].label)
  const [searchInput, setSearchInput] = useState('')
  const [appliedSearch, setAppliedSearch] = useState('')

  const getBooks = async (shelf = activeShelf, search = appliedSearch) => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/book-hub/books?shelf=${shelf}&search=${search}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)
      if (response.ok) {
        const data = await response.json()
        const formattedBooks = data.books.map(book => ({
          id: book.id,
          authorName: book.author_name,
          coverPic: book.cover_pic,
          rating: book.rating,
          readStatus: book.read_status,
          title: book.title,
        }))
        setBooksList(formattedBooks)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    let isMounted = true

    const fetchBooks = async () => {
      const jwtToken = Cookies.get('jwt_token')
      const apiUrl = `https://apis.ccbp.in/book-hub/books?shelf=${activeShelf}&search=${appliedSearch}`
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }

      try {
        const response = await fetch(apiUrl, options)
        if (!isMounted) return
        if (response.ok) {
          const data = await response.json()
          const formattedBooks = data.books.map(book => ({
            id: book.id,
            authorName: book.author_name,
            coverPic: book.cover_pic,
            rating: book.rating,
            readStatus: book.read_status,
            title: book.title,
          }))
          setBooksList(formattedBooks)
          setApiStatus(apiStatusConstants.success)
        } else {
          setApiStatus(apiStatusConstants.failure)
        }
      } catch {
        if (isMounted) {
          setApiStatus(apiStatusConstants.failure)
        }
      }
    }

    fetchBooks()

    return () => {
      isMounted = false
    }
  }, [activeShelf, appliedSearch])

  const onClickShelfTab = (shelfValue, shelfLabel) => {
    setApiStatus(apiStatusConstants.inProgress)
    setActiveShelf(shelfValue)
    setActiveShelfLabel(shelfLabel)
  }

  const onSearchClick = () => {
    setApiStatus(apiStatusConstants.inProgress)
    setAppliedSearch(searchInput)
  }

  const onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      setApiStatus(apiStatusConstants.inProgress)
      setAppliedSearch(searchInput)
    }
  }

  const onClearSearch = () => {
    setSearchInput('')
    setAppliedSearch('')
  }

  const renderBooksView = () => {
    if (booksList.length === 0) {
      return (
        <div className="no-books-container">
          <div className="no-books-card">
            <img
              src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764160548/Asset_1_1_tai7o5.png"
              alt="no books"
              className="no-books-img"
            />
            <p className="no-books-text">
              Your search for {appliedSearch} did not find any matches.
            </p>
            {appliedSearch && (
              <button
                type="button"
                className="clear-search-action-btn"
                onClick={onClearSearch}
              >
                Clear Search Filter
              </button>
            )}
          </div>
        </div>
      )
    }

    return (
      <ul className="books-display-list">
        {booksList.map(book => {
          const statusSlug = book.readStatus.toLowerCase().replace(/\s+/g, '-')
          return (
            <li key={book.id} className="book-item-card">
              <Link to={`/books/${book.id}`} className="book-item-link">
                <div className="book-item-cover-wrapper">
                  <img
                    src={book.coverPic}
                    alt={book.title}
                    className="book-item-cover-img"
                  />
                </div>
                <div className="book-item-details">
                  <h1 className="book-item-title" title={book.title}>{book.title}</h1>
                  <p className="book-item-author">{book.authorName}</p>
                  <div className="book-item-rating-container">
                    <span className="book-item-rating-label">Avg Rating</span>
                    <BsFillStarFill className="book-item-star-icon" />
                    <span className="book-item-rating-val">{book.rating}</span>
                  </div>
                  <p className="book-item-status">
                    Status : <span className={`book-item-status-highlight status-pill-${statusSlug}`}>{book.readStatus}</span>
                  </p>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    )
  }

  const renderFailureView = () => (
    <div className="bookshelves-failure-container">
      <div className="bookshelves-failure-card">
        <img
          src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764140492/Group_7522_1_bmsd5k.png"
          alt="failure view"
          className="bookshelves-failure-img"
        />
        <p className="bookshelves-failure-text">
          Something went wrong, Please try again.
        </p>
        <button
          type="button"
          className="bookshelves-try-again-btn"
          onClick={() => getBooks(activeShelf, appliedSearch)}
        >
          Try Again
        </button>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return <Loader />
      case apiStatusConstants.success:
        return renderBooksView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="bookshelves-route-container">
      <Header />
      <div className="bookshelves-body-container">
        {/* Desktop Sidebar */}
        <aside className="bookshelves-sidebar-desktop">
          <div className="sidebar-card">
            <h1 className="sidebar-heading">Bookshelves</h1>
            <ul className="sidebar-tabs-list">
              {bookshelvesList.map(shelf => (
                <li key={shelf.id} className="sidebar-tab-item">
                  <button
                    type="button"
                    className={`sidebar-tab-btn ${
                      activeShelf === shelf.value ? 'active-shelf-btn' : ''
                    }`}
                    onClick={() => onClickShelfTab(shelf.value, shelf.label)}
                  >
                    {getShelfIcon(shelf.value)}
                    <span>{shelf.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Books Content Area */}
        <main className="bookshelves-content-area">
          <div className="bookshelves-header-row">
            <div className="bookshelves-title-box">
              <h1 className="bookshelves-heading">{activeShelfLabel} Books</h1>
              {apiStatus === apiStatusConstants.success && (
                <span className="bookshelves-count-badge">
                  {booksList.length} {booksList.length === 1 ? 'Book' : 'Books'}
                </span>
              )}
            </div>

            <div className="bookshelves-search-bar">
              <input
                type="search"
                className="bookshelves-search-input"
                placeholder="Search"
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                onKeyDown={onKeyDownSearch}
              />
              {searchInput && (
                <button
                  type="button"
                  className="bookshelves-clear-btn"
                  onClick={onClearSearch}
                  aria-label="Clear search"
                >
                  <FiX />
                </button>
              )}
              <button
                type="button"
                className="bookshelves-search-btn"
                onClick={onSearchClick}
                testid="searchButton"
                data-testid="searchButton"
                aria-label="Search"
              >
                <BsSearch className="bookshelves-search-icon" />
              </button>
            </div>
          </div>

          {/* Mobile Shelves Horizontal Navigation */}
          <div className="bookshelves-mobile-tabs-container">
            <h1 className="mobile-shelves-title">Bookshelves</h1>
            <div className="mobile-shelves-scroll">
              {bookshelvesList.map(shelf => (
                <button
                  key={shelf.id}
                  type="button"
                  className={`mobile-shelf-pill-btn ${
                    activeShelf === shelf.value ? 'active-mobile-shelf-btn' : ''
                  }`}
                  onClick={() => onClickShelfTab(shelf.value, shelf.label)}
                >
                  {getShelfIcon(shelf.value)}
                  <span>{shelf.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bookshelves-results-container">{renderContent()}</div>
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default BookShelves

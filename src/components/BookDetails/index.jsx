import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { BsFillStarFill } from 'react-icons/bs'
import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'
import Loader from '../Loader'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookDetails = () => {
  const [bookDetails, setBookDetails] = useState(null)
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.inProgress)
  const { id } = useParams()

  const getBookDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/book-hub/books/${id}`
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
        const formattedData = {
          id: data.book_details.id,
          aboutAuthor: data.book_details.about_author,
          aboutBook: data.book_details.about_book,
          authorName: data.book_details.author_name,
          coverPic: data.book_details.cover_pic,
          rating: data.book_details.rating,
          readStatus: data.book_details.read_status,
          title: data.book_details.title,
        }
        setBookDetails(formattedData)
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

    const fetchDetails = async () => {
      const jwtToken = Cookies.get('jwt_token')
      const apiUrl = `https://apis.ccbp.in/book-hub/books/${id}`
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
          const formattedData = {
            id: data.book_details.id,
            aboutAuthor: data.book_details.about_author,
            aboutBook: data.book_details.about_book,
            authorName: data.book_details.author_name,
            coverPic: data.book_details.cover_pic,
            rating: data.book_details.rating,
            readStatus: data.book_details.read_status,
            title: data.book_details.title,
          }
          setBookDetails(formattedData)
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

    fetchDetails()

    return () => {
      isMounted = false
    }
  }, [id])

  const renderBookDetailsView = () => {
    if (!bookDetails) return null
    const {
      aboutAuthor,
      aboutBook,
      authorName,
      coverPic,
      rating,
      readStatus,
      title,
    } = bookDetails

    return (
      <div className="book-details-card">
        <div className="book-details-top-section">
          <img src={coverPic} alt={title} className="book-details-cover-img" />
          <div className="book-details-meta">
            <h1 className="book-details-title">{title}</h1>
            <p className="book-details-author">{authorName}</p>
            <div className="book-details-rating-row">
              <span className="book-details-rating-label">Avg Rating</span>
              <BsFillStarFill className="book-details-star-icon" />
              <span className="book-details-rating-val">{rating}</span>
            </div>
            <p className="book-details-status-row">
              Status :{' '}
              <span className="book-details-status-val">{readStatus}</span>
            </p>
          </div>
        </div>

        <hr className="book-details-separator" />

        <div className="book-details-bottom-section">
          <div className="book-details-about-block">
            <h1 className="book-details-about-heading">About Author</h1>
            <p className="book-details-about-text">{aboutAuthor}</p>
          </div>
          <div className="book-details-about-block">
            <h1 className="book-details-about-heading">About Book</h1>
            <p className="book-details-about-text">{aboutBook}</p>
          </div>
        </div>
      </div>
    )
  }

  const renderFailureView = () => (
    <div className="book-details-failure-container">
      <img
        src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764140492/Group_7522_1_bmsd5k.png"
        alt="failure view"
        className="book-details-failure-img"
      />
      <p className="book-details-failure-text">
        Something went wrong, Please try again.
      </p>
      <button
        type="button"
        className="book-details-try-again-btn"
        onClick={getBookDetails}
      >
        Try Again
      </button>
    </div>
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return <Loader />
      case apiStatusConstants.success:
        return renderBookDetailsView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="book-details-route-container">
      <Header />
      <main className="book-details-main-content">{renderContent()}</main>
      <Footer />
    </div>
  )
}

export default BookDetails

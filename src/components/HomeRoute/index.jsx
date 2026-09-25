import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'
import Loader from '../Loader'
import './index.css'

const SlickSlider = typeof Slider === 'function' ? Slider : Slider.default || Slider

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const sliderSettings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
  ],
}

const Home = () => {
  const [booksList, setBooksList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.inProgress)
  const navigate = useNavigate()

  const fetchTopRatedBooks = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/book-hub/top-rated-books'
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
    let isSubscribed = true

    const getInitialBooks = async () => {
      const jwtToken = Cookies.get('jwt_token')
      const apiUrl = 'https://apis.ccbp.in/book-hub/top-rated-books'
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }

      try {
        const response = await fetch(apiUrl, options)
        if (!isSubscribed) return
        if (response.ok) {
          const data = await response.json()
          const formattedBooks = data.books.map(book => ({
            id: book.id,
            authorName: book.author_name,
            coverPic: book.cover_pic,
            title: book.title,
          }))
          setBooksList(formattedBooks)
          setApiStatus(apiStatusConstants.success)
        } else {
          setApiStatus(apiStatusConstants.failure)
        }
      } catch {
        if (isSubscribed) {
          setApiStatus(apiStatusConstants.failure)
        }
      }
    }

    getInitialBooks()

    return () => {
      isSubscribed = false
    }
  }, [])

  const onClickFindBooks = () => {
    navigate('/shelf')
  }

  const renderSliderView = () => (
    <div className="slick-slider-wrapper">
      <SlickSlider {...sliderSettings}>
        {booksList.map(book => (
          <div key={book.id} className="slick-slide-item">
            <Link to={`/books/${book.id}`} className="slick-book-link">
              <div className="slick-book-card">
                <img
                  src={book.coverPic}
                  alt={book.title}
                  className="slick-book-cover-img"
                />
                <h1 className="slick-book-title">{book.title}</h1>
                <p className="slick-book-author">{book.authorName}</p>
              </div>
            </Link>
          </div>
        ))}
      </SlickSlider>
    </div>
  )

  const renderFailureView = () => (
    <div className="home-failure-view-container">
      <img
        src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764140492/Group_7522_1_bmsd5k.png"
        alt="failure view"
        className="home-failure-img"
      />
      <p className="home-failure-text">
        Something went wrong, Please try again.
      </p>
      <button
        type="button"
        className="home-try-again-btn"
        onClick={fetchTopRatedBooks}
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
        return renderSliderView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="home-route-container">
      <Header />
      <main className="home-main-content">
        <section className="home-hero-section">
          <h1 className="home-main-heading">
            Find Your Next Favorite Books?
          </h1>
          <p className="home-main-desc">
            You are in the right place. Tell us what titles or genres you have
            enjoyed in the past, and we will give you surprisingly insightful
            recommendations.
          </p>
          <div className="home-find-books-mobile-btn-container">
            <button
              type="button"
              className="home-find-books-btn"
              onClick={onClickFindBooks}
            >
              Find Books
            </button>
          </div>
        </section>

        <section className="home-top-rated-section">
          <div className="home-top-rated-header">
            <h1 className="home-top-rated-title">Top Rated Books</h1>
            <button
              type="button"
              className="home-find-books-btn home-desktop-find-btn"
              onClick={onClickFindBooks}
            >
              Find Books
            </button>
          </div>
          <div className="home-top-rated-body">{renderContent()}</div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home

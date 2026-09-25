import './index.css'

const NoBooksComponent = ({ searchText }) => (
  <div className="no-books-container">
    <img
      src="https://res.cloudinary.com/dv7ozkito/image/upload/v1764160548/Asset_1_1_tai7o5.png"
      alt="no books"
      className="no-books-img"
    />
    <p className="no-books-text">
      Your search for {searchText} did not find any matches.
    </p>
  </div>
)

export default NoBooksComponent

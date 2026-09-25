import './index.css'

const SomethingWentWrongComponent = ({ onClickRetry }) => (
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
      onClick={onClickRetry}
    >
      Try Again
    </button>
  </div>
)

export default SomethingWentWrongComponent

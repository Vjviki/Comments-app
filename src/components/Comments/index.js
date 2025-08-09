import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    nameInput: '',
    commentInput: '',
    commentsList: [],
  }

  onInputChange = event => {
    this.setState({nameInput: event.target.value})
  }

  onInputTextComment = event => {
    this.setState({commentInput: event.target.value})
  }

  onSubmitAddButton = event => {
    event.preventDefault()
    const {nameInput, commentInput} = this.state

    const randomColor =
    initialContainerBackgroundClassNames[Math.floor(Math.random() * initialContainerBackgroundClassNames.length)]

    const objectItem = {
      id: uuidv4(),
      name: nameInput,
      comment: commentInput,
      isLiked: false,
      date: new Date(),
      color: randomColor,
    }

    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, objectItem],
      nameInput: '',
      commentInput: '',
    }))
  }

  toggleIsLiked = id => {
    this.setState(prevState => ({
        commentsList: prevState.commentsList.map(eachvalue => {
        if (id === eachvalue.id) {
          return {...eachvalue, isLiked: !eachvalue.isLiked}
        }
        return eachvalue
      }),
    }))
  }

  deleteComment = id => {
    const {commentsList} = this.state
    const deleteList = commentsList.filter(eachItem => eachItem.id !== id)
    this.setState({commentsList: deleteList})
  }

  render() {
    const {nameInput, commentInput, commentsList} = this.state
    return (
      <div className="comments-app-container">
        <div className="comments-container">
          <h1 className="app-heading">Comments</h1>
        <div className="comments-inputs">
            <form className="form" onSubmit={this.onSubmitAddButton}>
                <p className="form-description">
                Say Something about 4.0 Technologies
                </p>
                <input
                type="text"
                className="name-input"
                placeholder="Your Name"
                onChange={this.onInputChange}
                value={nameInput}
                />
                <textarea
                rows="6"
                className="comment-input"
                placeholder="Your Comment"
                onChange={this.onInputTextComment}
                value={commentInput}
                />
                <button type="submit" className="add-button">
                Add Comments
                </button>
            </form>
            <img
                src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
                alt="comments"
                className="image"
            />
         </div> 
          <hr className="line" />
          <p className="heading">
          <span className="comments-count">{commentsList.length}</span> Comments
          </p>
          <ul className="comments-list">
            {commentsList.map(eachItem => (
              <CommentItem
              commentDetails={eachItem}
                key={eachItem.id}
                toggleIsLiked={this.toggleIsLiked}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments

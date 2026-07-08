import React, {useContext} from 'react'
import UserContext  from '../context/UserContext'


function Profile() {
  const { user } = useContext(UserContext)
  return (
    <div>
        if (!user) {
            <h1>Please login to view your profile</h1>
        } else {
            <div>
                <h1>Welcome, {user.username}!</h1>
                <p>Your profile information goes here.</p>
            </div>
        }
    </div>
  )
}

export default Profile
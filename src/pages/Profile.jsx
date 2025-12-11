import { useEffect,useState } from 'react'
import api from '../utils/axios'

const Profile = () => {
    const [user, setUser] = useState({})

    const getUserInfo = async () => {
        const { data, statusText } = await api.get("/auth/me")
        if (statusText === "OK") {
            setUser(data)
        }
    }
  useEffect(() => {
    getUserInfo()
  },[])

  return (
    <div className='flex w-full h-screen justify-center items-center text-black'>{user.firstname} {user.lastname}</div>
  )
}

export default Profile
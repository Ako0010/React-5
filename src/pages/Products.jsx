import Card from '../components/Card'
import { useState, useEffect } from 'react'
import { useDarkmode } from '../stores/darkmodeStore'
import api from '../utils/axios'
import { useTranslation } from 'react-i18next'
import LanguageSelector from '../components/LanguageSelector'


const App = () => {
  const { t } = useTranslation()
  const [searchterm, setSearchterm] = useState("")
  const [products, setProducts] = useState([])
  const {isDarkmodeEnabled,toggleDarkmode} = useDarkmode()

  const getProducts = async () => {
    try {
            const { data, statusText } = await api.get(searchterm.length >= 3 ? `https://ilkinibadov.com/api/v1/search?searchterm=${searchterm}` : "https://ilkinibadov.com/api/v1/products")
            console.log(data)
            if (statusText === "OK") {
                setProducts(searchterm.length >= 3 ? data.content : data.products)
            }
        } catch (error) {
            console.error(error)
        }
  }

  useEffect(() => {
    getProducts()
  }, [searchterm])

  return (
    <div className={`${isDarkmodeEnabled ? "bg-slate-900" : "bg-white"} transition-all duration-200`}>
      <h1 className='text-2xl'>{t("loginTitle")}</h1>
      <div className="w-full flex justify-center">
        <input type="text" className={`${isDarkmodeEnabled ? "placeholder:text-white text-white": "text-black"}border px-4 py-3 w-1/2 rounded-lg text-lg shadow-md`} placeholder="Search product..." value={searchterm}
          onChange={(e) => setSearchterm(e.target.value)}
        />
        <button onClick={toggleDarkmode} className='bg-red-600 text-white px-2'>{isDarkmodeEnabled ? "Disable Darkmode" : "Enable Darkmode"}</button>
        <LanguageSelector/>
      </div>
      <div className="w-full min-h-screen h-fit grid grid-cols-4 gap-5 p-5">
        {products.map(product => <Card key={product._id} product={product} />)}
      </div>  
   </div>  
  )
}

export default App
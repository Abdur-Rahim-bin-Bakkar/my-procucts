import axios from 'axios'
import './App.css'
import { Suspense, useState } from 'react'
import Ecommerce from './components/Ecommerce/Ecommerce'
const callApi = axios.get('https://dummyjson.com/products')
function App() {
  const [infos, setInfos] = useState({})
  const modal = (info) => {
    setInfos(info)
    document.getElementById('my_modal_2').showModal()
  }

  const [input, setINput] = useState('')
  const [search, setSearch] = useState('')
  console.log("input", input)
  console.log('search', search)
  const callApi2 = axios.get(`https://dummyjson.com/products/search?q=${search}`)
  return (
    <>
      
      <header className='p-4'>
        <input type="text" className='input' name="" id="" onChange={(e) => {
          setINput(e.target.value)
          e.preventDefault()
        }} />
        <button className='btn btn-primary mx-3' onClick={()=>setSearch(input)}>Search</button>
      </header>
      {/* modal  */}
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box">
          <div className='card border-1 border-success p-2 bg-amber-400 '>
            <div className="flex justify-between items-center">
              <img src={infos?.images} alt="" className='w-40' />
              <div className="">
                <img src={infos.meta?.qrCode} alt="" className='w-30 h-30 ' />
                <h3 className='font-bold text-lg text-amber-950'>QRCODE</h3>
              </div>

            </div>
            <hr />
            <div className="card-body">
              <p className='font-bold text-lg'>Width: {infos.weight}</p>
              <p className='font-bold text-lg'>Width: {infos.brand}</p>
            </div>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>



      {/* <Suspense fallback={<span className="loading loading-spinner loading-xl fixed top-[50%] left-[50%]"></span>}>
        <Ecommerce callApi={callApi} modal={modal}></Ecommerce>
      </Suspense> */}

      <Suspense fallback={<span className="loading loading-spinner loading-xl fixed top-[50%] left-[50%]"></span>}>
        <Ecommerce callApi={callApi2} modal={modal}></Ecommerce>
      </Suspense>


      
    </>
  )
}

export default App

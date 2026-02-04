import React, { useState } from 'react'
import { IoMdClose } from 'react-icons/io'
import { Link,  useNavigate } from 'react-router-dom'
import uploadFile from '../helpers/uploadFile'
import axios from 'axios'
import toast from 'react-hot-toast'


const RegisterPage = () => {




  const [data,setdata]=useState({
    name:"",
    email:"",
    password:"",
    profile_pic:""

  })
  const[uploadPhoto,setuploadPhoto]=useState("")
  const navigate = useNavigate()

  const handleOnchange=(e)=>{
    const {name,value}= e.target

    setdata((preve)=>{
      return{
        ...preve,
        [name]:value
      }
    })

  }
 const handleUploadPhoto= async(e)=>{
   const file=e.target.files[0]
   
   const uploadPhoto=await uploadFile(file)
  
   
   
   
   setuploadPhoto(file)
    
   setdata((preve)=>{
    return{
      ...preve,
      profile_pic:uploadPhoto?.url
    }
   })
   
 }
 const handleClearUploadPhoto=(e)=>{
   e.stopPropagation()
    e.preventDefault()
  setuploadPhoto(null)
   


 }
  
  
 const handleSubmit=async(e)=>{
  e.preventDefault()
  e.stopPropagation()

 const URL=`${import.meta.env.VITE_BACKEND_URL}/api/register`

 try{
      const response=await axios.post(URL,data)
      console.log("response",response);

      toast.success(response.data.message )
      
      if(response.data.success){
        setdata({
          name  :"",
          email :"",
          password :"",
          profile_pic :""
        })
       
      }


       navigate('/email')
  
      }
      
 
 catch(error){
    
  toast.error(error?.response?.data?.message)
  

 }


  console.log('data',data)

 } 
   

  return (
    <div className='mt-5 '>
      <div className='bg-white w-full max-w-md   rounded overflow-hidden p-4 mx-auto'>
        <h3>Welcomw to  Chat App</h3>

        <form className='grid gap-4' onSubmit={handleSubmit}>
          <div className='flex flex-col gap-1'>
            <label htmlFor='name'> Name:</label>
            <input type="text"
             id='name'
             name='name'
             placeholder='enter your name'
             className='bg-slate-100  px-2 py-1 focus:outline-cyan-400'
             value={data.name}
             onChange={handleOnchange}
             required
            />
          </div>
          <div className='flex flex-col gap-1'>
            <label htmlFor='email'> Email:</label>
            <input type="text"
             id='email'
             name='email'
             placeholder='enter your email'
             className='bg-slate-100  px-2 py-1 focus:outline-cyan-400'
             value={data.email}
             onChange={handleOnchange}
             required
            />

          </div>
           <div className='flex flex-col gap-1'>
            <label htmlFor='password'> Password:</label>
            <input type="password"
             id='password'
             name='password'
             placeholder='enter your Password'
             className='bg-slate-100  px-2 py-1 focus:outline-cyan-400'
             value={data.password}
             onChange={handleOnchange}
             required
            />

          </div>
          
           <div className='flex flex-col gap-1'>
            <label htmlFor='profile_pic'> Photo : 
            <div className='h-14 bg-slate-200 flex justify-center items-center border rounded hover:border-b-cyan-400 cursor-pointer'> 
              <p className='text-sm max-w[300px] text-ellipsis line-clamp-1'>
                {
                  uploadPhoto ?.name ? uploadPhoto?.name:"Upload Profile Photo"
                }
              </p>{
                uploadPhoto ?.name &&(
                   <button className='text-lg ml-2 hover:text-red-600' onClick={handleClearUploadPhoto}><IoMdClose/></button>

                )
              }
            
            </div>
            </label>
           <input type="file"
             id='profile_pic'
             name='profile_pic'
            
             className='bg-slate-100  px-2 py-1 focus:outline-cyan-400 ' 
            onChange={handleUploadPhoto}
            />



          </div>
          

          <button
            className='bg-cyan-400 text-lg px-4 py-1 hover:bg-cyan-700 rounded mt-2 font-bold text-white leading-relaxed tracking-wide'
          
          >Register</button>
        </form>
        <p className=' my-3 text-center'> Already Have Account ? <Link to={"/email"} className='hover: text-cyan-400 font-semibold'>Login</Link> </p>
      </div>
      
    </div>
  )
}

export default RegisterPage

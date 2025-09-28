import leftBg from './assets/image/Pexels Photo by Pixabay.png'
import google from './assets/image/Google.png'
import facebook from './assets/image/Facebook.png'

export default function Signup(){
    return(
        <div className="w-screen h-screen flex ">
            {/* Left Part (image) */}
            <div className="w-1/2 bg-center bg-cover bg-no-repeat" style={{backgroundImage: `url(${leftBg})`}}>
            </div>

            {/* Right part */}
            <div className="w-1/2 bg-[#184D2AD4] py-5 px-14">
                <form action="">
                    <p className='font-bold text-center text-2xl text-white'>Create A New Account</p>

                    <div className='flex justify-between mt-14'>
                        <div className='bg-white py-3 px-2'>
                            <input type="text" placeholder='First Name' className='focus:ring-0 focus:outline-0'/>
                        </div>

                        <div className='bg-white py-3 px-2'>
                            <input type="text" placeholder='Last Name' className='focus:ring-0 focus:outline-0'/>
                        </div>
                    </div>

                    <div className='bg-white py-3 px-2 mt-5'>
                        <input type="email" placeholder='Email'  className='w-full focus:ring-0 focus:outline-0'/>
                    </div>

                    <div className='bg-white py-3 px-2 mt-5'>
                        <input type="password" placeholder='Create Password'  className='w-full focus:ring-0 focus:outline-0'/>
                    </div>

                    <div className='bg-white py-3 px-2 mt-5'>
                        <input type="password" placeholder='Confirm Password'  className='w-full focus:ring-0 focus:outline-0'/>
                    </div>

                    <div className='mt-14 flex justify-center'>
                        <button className='bg-green-800 text-white px-24 py-4 font-semibold cursor-pointer'>Sign Up</button>
                    </div>

                    <p className='text-center mt-7 font-semibold'>Or</p>

                    <div className='flex justify-center gap-14 mt-7'>

                        <button className='cursor-pointer'>
                            <img src={google} alt="" className='w-6 h-6'/>
                        </button>

                        <button className='cursor-pointer'>
                            <img src={facebook} alt="" className='w-6 h-6'/>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
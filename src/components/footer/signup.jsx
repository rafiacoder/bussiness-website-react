import React from 'react'

function Signup() {
    return (
        <>
            <div className="flex flex-col md:flex-row justify-between border m-4 md:m-10 p-6 md:p-10 bg-white ">
        
                <div className="p-2 md:p-5 text-center md:text-left">
                    <h1 className="font-bold text-2xl md:text-3xl mb-3 md:mb-5">
                        Sign Up for Our Newsletter
                    </h1>
                    <p className="text-sm md:text-md text-gray-600 mb-5">
                        The best of Business news, in your inbox.
                    </p>
                </div>


                <div className="p-2 md:p-5 flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full sm:w-[250px] md:w-[310px] p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
                    />
                    <button className="w-full sm:w-auto border text-black px-6 py-3 rounded hover:bg-black hover:text-white transition">
                        Subscribe
                    </button>
                </div>
            </div>
        </>
    )
}

export default Signup

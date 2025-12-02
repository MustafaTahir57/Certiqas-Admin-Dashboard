import React from 'react'

const Loader = ({name}) => {
    return (
        <div className="flex justify-center items-center w-full">
            <div className="w-full max-w-6xl bg-[#191919] p-6 rounded-xl shadow-xl">
                <h1 className="text-xl mb-6 font-medium text-white">{name} List</h1>
                <div className="flex flex-col items-center justify-center py-16">
                    <div className="relative w-16 h-16 mb-4">
                        <div className="absolute inset-0 border-4 border-[#262626] rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-[#C7A762] rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <p className="text-gray-400 text-sm">Loading {name}...</p>
                </div>
            </div>
        </div>
    )
}

export default Loader
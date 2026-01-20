import React from 'react'
import { Link } from 'react-router-dom'
import moment from 'moment'

function BlogCard({ blog }) {
    return (
        <Link
            to={`/blog/${blog._id || blog.id}`}
            className="group block w-full max-w-[350px] mx-auto bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
        >
            {/* Image Section */}
            <div className="relative h-[200px] overflow-hidden">
                <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <span className="absolute bottom-3 left-3 bg-white/90 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {blog.category}
                </span>
            </div>

            {/* Content Section */}
            <div className="p-4 flex flex-col h-[250px]">
                <p className="text-xs text-gray-500 mb-2">
                    {moment(blog.createdAt).format('MMMM Do, YYYY')}
                </p>

                <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors mb-2 line-clamp-2">
                    {blog.title}
                </h3>

                <p className="text-sm text-gray-600 line-clamp-3 flex-grow">
                    {blog.subTitle}
                </p>

                {/* Redesigned Read More */}
                <div className="mt-4">
                    <span
                        className="inline-flex items-center gap-2 text-sm font-semibold 
            text-white bg-blue-600 px-4 py-2 rounded-full
            hover:bg-blue-700 transition-all duration-300"
                    >
                        Read More
                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                            →
                        </span>
                    </span>
                </div>
            </div>
        </Link>
    )
}

export default BlogCard

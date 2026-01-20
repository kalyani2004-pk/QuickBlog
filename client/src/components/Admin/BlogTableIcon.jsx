import React from 'react'
import assets from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const BlogTableIcon = ({ blog, fetchBlogs, index }) => {

    const { title, createdAt } = blog;
    const BlogDate = new Date(createdAt)

    const { axios, fetchBlogs: globalFetchBlogs } = useAppContext();

    const deleteBlog = async () => {
        const confirm = window.confirm('Are you sure you want to delete this blog?')
        if (!confirm) return;
        try {
            const { data } = await axios.post('/api/blog/delete', { id: blog._id })
            if (data.success) {
                toast.success(data.message)
                await fetchBlogs()
                await globalFetchBlogs()  // Refresh global blogs for home page
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const togglePublish = async () => {
        try {
            const { data } = await axios.post('/api/blog/toggle-publish', { id: blog._id })
            if (data.success) {
                toast.success(data.message)
                await fetchBlogs()
                await globalFetchBlogs()  // Refresh global blogs for home page
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }

    }

    return (
        <tr className="border-y border-gray-300">
            <th className="px-2 py-4 text-center">{index}</th>
            <td className="px-2 py-4">{title}</td>
            <td className="px-2 py-4 max-sm:hidden">{BlogDate.toDateString()}</td>
            <td className="px-2 py-4 max-sm:hidden">
                <p className={blog.isPublished ? "text-green-600" : "text-orange-700"}>
                    {blog.isPublished ? "Published" : "Unpublished"}
                </p>
            </td>
            <td className="px-2 py-4">
                <div className="flex items-center justify-start gap-2 text-xs">
                    <button onClick={togglePublish} className="border px-2 py-0.5 rounded cursor-pointer">
                        {blog.isPublished ? "Unpublish" : "Publish"}
                    </button>
                    <img
                        src={assets.cross_icon}
                        className="w-4 h-4 hover:scale-110 transition-all cursor-pointer"
                        alt="" onClick={deleteBlog}
                    />
                </div>
            </td>
        </tr>
    )
}

export default BlogTableIcon

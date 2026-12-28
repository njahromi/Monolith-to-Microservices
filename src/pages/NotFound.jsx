import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="max-w-xl mx-auto card text-center">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Page not found</h1>
      <p className="text-gray-600 mb-6">
        That route is not part of the migration planner.
      </p>
      <Link to="/" className="btn-primary inline-flex">
        Back to dashboard
      </Link>
    </div>
  )
}

export default NotFound

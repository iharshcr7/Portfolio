import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="container-max section-padding flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-8xl md:text-9xl font-heading font-bold gradient-text mb-4">
        404
      </h1>
      <p className="text-xl text-muted mb-8">
        The page you're looking for doesn't exist.
      </p>
      <Link to="/">
        <Button variant="primary">
          <ArrowLeft size={16} />
          Back Home
        </Button>
      </Link>
    </div>
  )
}

import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-20">
      <div className="text-center">
        <p className="font-jakarta text-7xl font-extrabold tracking-tight text-primary md:text-9xl">
          404
        </p>
        <h1 className="mt-4 font-jakarta text-2xl font-extrabold text-ink md:text-3xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-md font-inter text-ink/70">
          The page you're looking for doesn't exist or has moved. Let's get you back on track toward
          your bright future.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/" icon="fa-solid fa-house">
            Back to Home
          </Button>
          <Button to="/destinations" variant="outline">
            Explore Destinations
          </Button>
        </div>
      </div>
    </section>
  )
}

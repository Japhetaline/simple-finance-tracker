import Header from './Header.jsx'
import Container from './Container.jsx'

export default function Layout({ children }) {
  return (
    <div className="min-h-dvh bg-gray-50 text-gray-900">
      <Header />
      <main className="py-6">
        <Container>
          {children}
        </Container>
      </main>
    </div>
  )
}



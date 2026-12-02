import { Suspense, lazy } from 'react';
import { Outlet, RouterProvider, createBrowserRouter } from 'react-router';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Home from './Pages/Home';

const About = lazy(() => import('./Pages/About'));
const Blog = lazy(() => import('./Pages/Blog'));
const BookAppointment = lazy(() => import('./Pages/BookAppointment'));
const Careers = lazy(() => import('./Pages/Careers'));
const Contact = lazy(() => import('./Pages/Contact'));
const Knowledge = lazy(() => import('./Pages/Knowledge'));
const News = lazy(() => import('./Pages/News'));
const PlaceholderPage = lazy(() => import('./Pages/PlaceholderPage'));
const Services = lazy(() => import('./Pages/Services'));
const Societies = lazy(() => import('./Pages/Societies'));

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-clip">
      <Navbar />
      <main className="w-full pt-20 flex-1">
        <Suspense
          fallback={
            <div className="w-full min-h-[50vh] flex items-center justify-center text-primary font-label-lg">
              Loading...
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/services', element: <Services /> },
      { path: '/societies', element: <Societies /> },
      { path: '/knowledge', element: <Knowledge /> },
      { path: '/blog/:slug?', element: <Blog /> },
      { path: '/news/:slug?', element: <News /> },
      { path: '/videos', element: <PlaceholderPage title="Legal Masterclass Videos" /> },
      { path: '/careers', element: <Careers /> },
      { path: '/contact', element: <Contact /> },
      { path: '/book-appointment', element: <BookAppointment /> },
      { path: '/privacy-policy', element: <PlaceholderPage title="Privacy Policy" /> },
      { path: '/terms-of-service', element: <PlaceholderPage title="Terms of Service" /> },
      { path: '/statutory-disclaimer', element: <PlaceholderPage title="Statutory Disclaimer" /> },
      { path: '*', element: <PlaceholderPage title="Page Not Found" /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

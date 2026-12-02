import { Suspense, lazy } from 'react';
import { Outlet, RouterProvider, createBrowserRouter } from 'react-router';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Home from './pages/Home';

const PlaceholderPage = lazy(() => import('./pages/PlaceholderPage'));

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-hidden">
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
      { path: '/about', element: <PlaceholderPage title="About Puranik & Associates" /> },
      { path: '/services', element: <PlaceholderPage title="Specialist Society Services" /> },
      { path: '/societies', element: <PlaceholderPage title="Societies We Serve" /> },
      { path: '/knowledge', element: <PlaceholderPage title="CHS Knowledge Center" /> },
      { path: '/blog', element: <PlaceholderPage title="Advisory Blog & Commentary" /> },
      { path: '/news', element: <PlaceholderPage title="Maharashtra CHS News Desk" /> },
      { path: '/videos', element: <PlaceholderPage title="Legal Masterclass Videos" /> },
      { path: '/careers', element: <PlaceholderPage title="Careers at Puranik & Associates" /> },
      { path: '/contact', element: <PlaceholderPage title="Contact Our Advisory Desk" /> },
      { path: '/book-appointment', element: <PlaceholderPage title="Book an Executive Consultation" /> },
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

import Page from '../components/layout/Page';
import useSeo from '../lib/useSeo';
import Button from '../components/ui/Button';
import Logo from '../components/ui/Logo';

export default function NotFound() {
  useSeo('Page not found');
  return (
    <Page>
      <section className="relative grid min-h-[90vh] place-items-center overflow-hidden pt-24 text-center">
        <div className="beam" />
        <div className="container-x relative">
          <Logo variant="symbol" className="mx-auto w-20 animate-spinSlow opacity-80" />
          <h1 className="display mt-10 text-[120px] sm:text-[180px]">4<em className="text-lime">0</em>4</h1>
          <p className="lead mx-auto mt-4 max-w-md">This page isn’t visible yet. Let’s get you back to something that is.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/">Back to home</Button>
            <Button to="/contact" variant="ghost">Contact us</Button>
          </div>
        </div>
      </section>
    </Page>
  );
}

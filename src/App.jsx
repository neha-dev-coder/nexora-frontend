import Button from './components/Button.jsx';
import FeatureCard from './components/FeatureCard.jsx';
import ProductCard from './components/ProductCard.jsx';

const features = [
  {
    icon: '🚚',
    title: 'Fast Delivery',
    description: 'Receive orders quickly with dependable shipping and precise delivery windows.',
  },
  {
    icon: '💳',
    title: 'Secure Payments',
    description: 'Checkout with confidence using encrypted payments and trusted gateway support.',
  },
  {
    icon: '🎁',
    title: 'Earn Rewards',
    description: 'Collect points on every purchase and unlock premium discounts instantly.',
  },
  {
    icon: '🔄',
    title: 'Easy Returns',
    description: 'Return or exchange products with a smooth process and friendly support.',
  },
];

const products = [
  {
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    title: 'Signature Smartwatch',
    category: 'Wearables',
    price: '$269',
  },
  {
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    title: 'Luxury Headphones',
    category: 'Audio',
    price: '$179',
  },
  {
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80',
    title: 'Modern Desk Lamp',
    category: 'Home',
    price: '$99',
  },
  {
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    title: 'Everyday Backpack',
    category: 'Travel',
    price: '$119',
  },
  {
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80',
    title: 'Sleek Sunglasses',
    category: 'Lifestyle',
    price: '$79',
  },
  {
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    title: 'Crafted Home Speaker',
    category: 'Living',
    price: '$139',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between gap-8 py-4">
          <div className="flex items-center gap-3 text-lg font-semibold text-slate-900">
            <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 shadow-soft">
              N
            </div>
            Nexora
          </div>
          <nav className="hidden items-center gap-10 md:flex">
            {['Home', 'Products', 'Features', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-600 transition hover:text-slate-900">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button className="hidden rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 md:inline-flex">
              Login
            </button>
            <Button>Sign Up</Button>
          </div>
        </header>

        <main className="mt-10 space-y-20">
          <section id="home" className="overflow-hidden rounded-[2.5rem] bg-white px-6 py-10 shadow-soft sm:px-10 lg:py-14">
              <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-white via-slate-50 to-slate-100 px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14">
              <div className="max-w-2xl">
                <p className="mb-4 inline-flex rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold text-blue-600 shadow-sm">
                  Premium shopping, reimagined
                </p>
                <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                  Smart Shopping Experience
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                  Discover products, earn rewards, and shop smarter with Nexora. A premium platform built for effortless shopping.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button className="min-w-[140px]">Shop Now</Button>
                  <button className="inline-flex min-w-[140px] items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300 hover:bg-slate-50">
                    Explore
                  </button>
                </div>
              </div>

              <div className="mt-12 lg:mt-0 lg:max-w-xl">
                <div className="relative mx-auto max-w-md">
                  <div className="absolute -left-10 top-7 h-28 w-28 rounded-full bg-blue-100 blur-3xl"></div>
                  <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-soft">
                    <div className="flex items-center justify-between rounded-3xl bg-white p-5 shadow-sm">
                      <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Featured</p>
                        <p className="mt-2 text-sm font-semibold text-slate-900">Nexora Essentials</p>
                      </div>
                      <div className="rounded-3xl bg-blue-50 px-3 py-2 text-sm text-blue-600">New</div>
                    </div>
                    <img
                      src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
                      alt="Premium product display"
                      className="mt-6 h-[360px] w-full rounded-[1.75rem] object-cover shadow-[0_20px_80px_rgba(15,23,42,0.08)] transition duration-500 hover:scale-105"
                    />
                    <div className="mt-6 flex items-center justify-between text-slate-700">
                      <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Elegant Designs</p>
                        <p className="mt-2 font-semibold text-slate-900">Home accessories</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">$89</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="features" className="space-y-8">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Why choose Nexora</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Built for effortless shopping and premium value.
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {features.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </div>
          </section>

          <section id="products" className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Featured products</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  Discover curated picks for your lifestyle.
                </h2>
              </div>
              <Button variant="secondary">View All</Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.title} product={product} />
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] bg-gradient-to-r from-slate-900 via-blue-600 to-blue-500 px-8 py-12 text-white shadow-soft sm:px-12 sm:py-14">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Ready to elevate your shopping?</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Start Shopping Today
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
                Join Nexora and unlock smarter shopping, exclusive offers, and seamless checkout in one elegant platform.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button className="bg-white text-slate-900 hover:bg-slate-100">Get Started</Button>
                <a href="#products" className="text-sm font-semibold text-slate-200 transition hover:text-white">
                  Browse products →
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="mt-14 border-t border-slate-700/30 bg-slate-950 px-6 py-12 text-slate-300 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-400">About</p>
                <h3 className="mt-4 text-xl font-semibold text-white">Nexora</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                  Nexora is a modern e-commerce platform designed to provide a smart shopping experience with rewards, fast delivery, and secure payments.
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-400">Contact</p>
                <div className="mt-4 space-y-3 text-sm leading-7 text-slate-400">
                  <p className="flex items-center gap-3">
                    <span className="text-blue-300">✉️</span>
                    <a href="mailto:support@nexora.com" className="transition hover:text-white">support@nexora.com</a>
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="text-blue-300">📞</span>
                    <span>+91 9876543210</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="text-blue-300">📍</span>
                    <span>India</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-400">Privacy</p>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                  We value your privacy. Your data is safe and never shared with third parties.
                </p>
                <div className="mt-5 space-y-3 text-sm text-slate-400">
                  <a href="#privacy" className="block transition hover:text-white">Privacy Policy</a>
                  <a href="#terms" className="block transition hover:text-white">Terms & Conditions</a>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-800 pt-6 sm:flex sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">© 2026 Nexora. All rights reserved.</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-0">
                {[
                  { label: 'Instagram', icon: '📸', href: 'https://instagram.com' },
                  { label: 'Twitter', icon: '🐦', href: 'https://twitter.com' },
                  { label: 'LinkedIn', icon: '🔗', href: 'https://linkedin.com' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-300 transition hover:border-blue-500 hover:bg-slate-800 hover:text-white"
                  >
                    <span>{social.icon}</span>
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

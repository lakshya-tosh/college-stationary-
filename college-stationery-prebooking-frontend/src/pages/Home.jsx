import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="badge">Somaiya Pay</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-3">
              Prebook prints & stationery. <span className="text-blue-600">Skip the queue.</span>
            </h1>
            <p className="mt-4 text-gray-600">
              Upload PDFs, choose options, reserve a pickup slot, and we’ll have everything ready when you arrive.
            </p>
            <div className="mt-6 flex gap-3">
              <Link to="/print" className="btn btn-primary">Start a Print Job</Link>
              <Link to="/catalog" className="btn btn-secondary">Browse Catalog</Link>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="card p-4 text-center">
                <p className="text-2xl font-bold">15–30m</p>
                <p className="text-xs text-gray-600">Avg. pickup time</p>
              </div>
              <div className="card p-4 text-center">
                <p className="text-2xl font-bold">120+</p>
                <p className="text-xs text-gray-600">Bookings today</p>
              </div>
              <div className="card p-4 text-center">
                <p className="text-2xl font-bold">4.8★</p>
                <p className="text-xs text-gray-600">Student rating</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white">
              <p className="text-sm opacity-90">Quick booking</p>
              <h3 className="text-2xl font-semibold mt-2">Report print + spiral binding?</h3>
              <p className="mt-2 opacity-90">Upload your PDF, choose A4, double-sided, B/W, and binding. We’ll ping you when it’s ready.</p>
              <Link to="/print" className="btn btn-secondary mt-4">Create Print Job</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE GRID */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-bold">Why students love it</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="card p-5">
              <p className="font-semibold">Real-time pickup slots</p>
              <p className="text-sm text-gray-600 mt-1">Pick a window that fits your schedule—no lines, no stress.</p>
            </div>
            <div className="card p-5">
              <p className="font-semibold">Transparent pricing</p>
              <p className="text-sm text-gray-600 mt-1">Know your cost before you book. Discounts on double-sided jobs.</p>
            </div>
            <div className="card p-5">
              <p className="font-semibold">Everything in one place</p>
              <p className="text-sm text-gray-600 mt-1">Pens, notebooks, lamination, binding—add to cart with one tap.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-bold">How it works</h2>
          <ol className="mt-6 grid md:grid-cols-4 gap-6">
            {[
              ["Upload", "Drop PDFs or images and set print options."],
              ["Add Stationery", "Pick notebooks, pens, lamination, etc."],
              ["Choose Slot", "Reserve a pickup time that suits you."],
              ["Collect", "Pay online or at the counter—done!"],
            ].map(([title, desc], i)=>(
              <li key={i} className="card p-5">
                <div className="badge">Step {i+1}</div>
                <p className="font-semibold mt-2">{title}</p>
                <p className="text-sm text-gray-600 mt-1">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CATEGORIES PREVIEW */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold">Popular categories</h2>
            <Link to="/catalog" className="link text-sm">See all</Link>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6">
            {[
              ["Writing", "src/pen.jpeg"],
              ["Notebooks", "src/book.webp"],
              ["Services", "src/cover page.png"],
              ["Exam Essentials", "src/assets/clipboard.jpg"],
            ].map(([name, img])=>(
              <div key={name} className="card p-0 overflow-hidden">
                <img src={`/images/home/${img}`} alt={name} className="h-36 w-full object-cover"/>
                <div className="p-4 flex items-center justify-between">
                  <p className="font-semibold">{name}</p>
                  <Link to="/catalog" className="link text-sm">Shop →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-bold">Students say</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {[
              ["Arjun, CSE", "Booked at 9am, picked at 9:25. Binding was perfect."],
              ["Meera, ECE", "Love the catalog—grabbed exam sheets and pens together."],
              ["Rahul, IT", "Transparent pricing. Double-sided saves money."],
            ].map(([name, quote], i)=>(
              <div key={i} className="card p-5">
                <p className="text-gray-700">“{quote}”</p>
                <p className="mt-3 text-sm text-gray-500">— {name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm opacity-90">Ready to go?</p>
            <h3 className="text-2xl font-semibold mt-1">Prebook now and save time</h3>
          </div>
          <div className="flex gap-3">
            <Link to="/print" className="btn btn-secondary">Start Print</Link>
            <Link to="/catalog" className="btn btn-secondary">Open Catalog</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

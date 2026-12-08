import Image from "next/image";
import ContactForm from "@/components/ContactForm";

const WHATSAPP_URL = "https://wa.me/56900000000?text=Hi%20Caf%C3%A9%20Andino!";

const MENU = [
  { name: "Andean Espresso", image: "https://images.unsplash.com/photo-1755284489379-e32c84a185ec?w=800&q=75&fm=jpg&fit=crop", price: "$2.900", desc: "Single origin, notes of cacao and panela." },
  { name: "Cappuccino", image: "https://images.unsplash.com/photo-1524671710025-d79530c2f957?w=800&q=75&fm=jpg&fit=crop", price: "$3.500", desc: "Velvety milk foam over a double shot." },
  { name: "Cold Brew", image: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=800&q=75&fm=jpg&fit=crop", price: "$3.900", desc: "Steeped 18 hours, smooth and refreshing." },
  { name: "Alfajor de la Casa", image: "https://images.unsplash.com/photo-1611755257881-842a74333310?w=800&q=75&fm=jpg&fit=crop", price: "$2.200", desc: "Homemade, filled with dulce de leche." },
  { name: "Avocado Toast", image: "https://images.unsplash.com/photo-1490091119006-59eb16fe739d?w=800&q=75&fm=jpg&fit=crop", price: "$4.900", desc: "Sourdough, avocado, tomato and olive oil." },
  { name: "Cheesecake", image: "https://images.unsplash.com/photo-1695088957322-e253097aa640?w=800&q=75&fm=jpg&fit=crop", price: "$3.800", desc: "Creamy, with a berry compote." },
];

const TESTIMONIALS = [
  { quote: "The best flat white in town. I come every morning.", author: "Camila R." },
  { quote: "Perfect place to work: great Wi-Fi, quiet and delicious coffee.", author: "Diego M." },
  { quote: "Friendly staff and the alfajores are amazing.", author: "Valentina S." },
];

const NAV = [
  { href: "#menu", label: "Menu" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-stone-50/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold text-amber-900 md:text-xl">☕ Café Andino</a>
          <ul className="flex gap-4 text-sm font-medium sm:gap-5">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-amber-800">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section className="bg-stone-900 bg-[linear-gradient(to_right,rgba(28,25,23,0.85),rgba(120,53,15,0.55)),url(/hero-cafe.jpg)] bg-cover bg-center text-white">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <p className="mb-3 text-sm uppercase tracking-widest text-amber-200">Specialty coffee</p>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">
              Coffee from the Andes, roasted with love.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-amber-100">
              Fresh pastries, cozy corners and the best beans from Latin America.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#menu" className="rounded-lg bg-white px-6 py-3 font-semibold text-amber-900 hover:bg-amber-100">
                See the menu
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="rounded-lg border border-white px-6 py-3 font-semibold hover:bg-white/10">
                Order on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <h2 className="text-3xl font-bold">Our menu</h2>
          <p className="mt-2 text-stone-600">Made fresh every day.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MENU.map((item) => (
              <article key={item.name} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200">
                <div className="relative aspect-[4/3] bg-amber-100">
                  <Image src={item.image} alt={item.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold">{item.name}</h3>
                  <span className="font-bold text-amber-800">{item.price}</span>
                </div>
                <p className="mt-2 text-sm text-stone-600">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="reviews" className="scroll-mt-20 bg-amber-50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-bold">What our customers say</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure key={t.author} className="rounded-2xl bg-white p-6 shadow-sm">
                  <blockquote className="text-stone-700">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-amber-900">— {t.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto grid max-w-6xl scroll-mt-20 gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Visit us</h2>
            <p className="mt-4 text-stone-600">Av. Los Andes 123, Santiago</p>
            <p className="text-stone-600">Mon–Sat · 8:00 – 20:00</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700">
              Chat on WhatsApp
            </a>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} Café Andino · Demo project — fictional business.
      </footer>
    </>
  );
}

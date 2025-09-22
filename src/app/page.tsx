import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12 text-center">
      {/* Hero */}
      <div className="space-y-4">
        <h2 className="text-5xl font-extrabold text-green-800">
          Welcome to CarePlus Hospital
        </h2>
        <p className="text-lg text-gray-600">
          Providing quality healthcare services with compassion and care.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="Hospital Building"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-green-700"
          priority
        />
      </div>

      {/* Services */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-green-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-green-800">Emergency Care</h3>
          <p className="mt-2 text-gray-700">24/7 emergency and ambulance services.</p>
        </div>
        <div className="bg-green-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-green-800">Expert Doctors</h3>
          <p className="mt-2 text-gray-700">Highly qualified medical specialists.</p>
        </div>
        <div className="bg-green-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-green-800">Modern Facilities</h3>
          <p className="mt-2 text-gray-700">Advanced technology and equipment.</p>
        </div>
      </div>
    </section>
  );
}

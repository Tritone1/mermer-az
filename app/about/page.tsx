export default function AboutPage() {
  return (
    <main className="bg-white">
      {/* Header */}
      <section className="px-4 py-16 md:py-24 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Mermer.az</h1>
          <p className="text-xl opacity-90">
            Crafting timeless beauty with premium marble since 1995
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Our Story</h2>
          
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              Mermer.az was founded in 1995 with a simple vision: to bring the timeless beauty 
              of marble to homes and public spaces across Azerbaijan and beyond. What started as 
              a small family operation has grown into one of the region's premier marble artisan companies.
            </p>

            <p>
              Over nearly three decades, we've perfected our craft, combining traditional stone-working 
              techniques with modern technology. Our team of master artisans takes pride in every piece 
              they create, understanding that marble work is not just a job—it's an art form that will 
              be admired for generations.
            </p>

            <p>
              From elegant monuments to stunning kitchen countertops, from intricate sculptures to 
              luxurious flooring installations, Mermer.az has earned a reputation for uncompromising 
              quality, reliability, and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-700">
                To deliver exceptional marble works that exceed customer expectations, 
                combining artistic vision with technical excellence.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To be recognized as the leading marble craftsmen in the region, known 
                for innovation, quality, and timeless creations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-2xl font-bold mb-4">Our Values</h3>
              <p className="text-gray-700">
                Excellence, integrity, creativity, and customer-centricity drive everything 
                we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Hasan Mammadov',
                position: 'Founder & Master Artisan',
                bio: '30+ years of expertise in marble carving and monument design.',
              },
              {
                name: 'Leyla Hasanova',
                position: 'Design Director',
                bio: 'Expert in contemporary marble design and architectural integration.',
              },
              {
                name: 'Ramin Azizov',
                position: 'Project Manager',
                bio: 'Ensures every project is delivered on time with exceptional quality.',
              },
            ].map((member, idx) => (
              <div key={idx} className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-xl text-center">
                <div className="text-6xl mb-4">👤</div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-purple-600 font-semibold mb-3">{member.position}</p>
                <p className="text-gray-700">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">25+</div>
              <p className="text-lg opacity-90">Years of Experience</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-lg opacity-90">Completed Projects</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">1000+</div>
              <p className="text-lg opacity-90">Satisfied Clients</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">15+</div>
              <p className="text-lg opacity-90">Countries Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Recognition & Awards</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                award: 'Best Marble Craftsman',
                organization: 'Azerbaijan Arts & Culture Foundation',
                year: '2023',
              },
              {
                award: 'Excellence in Design',
                organization: 'International Stone Federation',
                year: '2022',
              },
              {
                award: 'Customer Choice Award',
                organization: 'Baku Business Council',
                year: '2021',
              },
              {
                award: 'Sustainable Practice Award',
                organization: 'Green Business Initiative',
                year: '2020',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-600">
                <h3 className="text-lg font-bold mb-2">{item.award}</h3>
                <p className="text-gray-600 mb-2">{item.organization}</p>
                <p className="text-sm text-gray-500">{item.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p className="text-gray-600 text-lg mb-8">
            Have questions or ready to start your next marble project? We'd love to hear from you.
          </p>
          <div className="space-y-4">
            <a href="mailto:info@mermer.az" className="block text-purple-600 font-bold hover:underline">
              📧 info@mermer.az
            </a>
            <a href="tel:+994123456789" className="block text-purple-600 font-bold hover:underline">
              📞 +994 (12) 345-67-89
            </a>
            <p className="text-gray-600">
              📍 Baku, Azerbaijan<br />
              Working Hours: Mon-Fri 9AM-6PM
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

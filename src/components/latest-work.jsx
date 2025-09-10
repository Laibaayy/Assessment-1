export const LatestWork = () => {
  const books = [
    {
      title: "Project Title",
      subtitle: "UI, Art direction",
      image: "/images/bb-orange.webp",
    },
    {
      title: "Project Title",
      subtitle: "UI, Art direction",
      image: "/images/pp-management.webp",
    },
    {
      title: "Project Title",
      subtitle: "UI, Art direction",
      image: "/images/art.jpg",
    },
    {
      title: "Project Title",
      subtitle: "UI, Art direction",
      image: "/images/isaiah.png",
    },
    {
      title: "Project Title",
      subtitle: "UI, Art direction",
      image: "/images/mex.jfif",
    },
    {
      title: "Project Title",
      subtitle: "UI, Art direction",
      image: "/images/job.webp",
    },
  ];

  const BookCard = ({ title, subtitle, image }) => (
    <div>
      <div className="h-48 md:h-64 mb-4 rounded-lg overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">
        {title}
      </h3>
      <p className="text-gray-600 text-sm">{subtitle}</p>
    </div>
  );

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-16">
          Latest work
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {books.map((book, index) => (
            <BookCard
              key={index}
              title={book.title}
              subtitle={book.subtitle}
              image={book.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

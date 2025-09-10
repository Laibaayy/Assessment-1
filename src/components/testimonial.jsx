const Testimonial = () => {
  const testimonials = [
    {
      name: "Gemma Nolen",
      company: "Google",
      review:
        "This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com",
      image: "/images/woman.webp",
    },
    {
      name: "John Doe",
      company: "Apple",
      review: "Fantastic service and professional results. Highly recommend.",
      image: "/images/woman.webp",
    },
    {
      name: "Jane Smith",
      company: "Microsoft",
      review:
        "Very creative and attentive to details. Loved working with them.",
      image: "/images/woman.webp",
    },
    {
      name: "Gemma Nolen",
      company: "Google",
      review:
        "This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com",
      image: "/images/woman.webp",
    },
    {
      name: "John Doe",
      company: "Apple",
      review: "Fantastic service and professional results. Highly recommend.",
      image: "/images/woman.webp",
    },
    {
      name: "Jane Smith",
      company: "Microsoft",
      review:
        "Very creative and attentive to details. Loved working with them.",
      image: "/images/woman.webp",
    },
  ];
  return (
    <section className=" py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-16">
          Testimonial
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-gray-100 p-4 md:p-6 rounded-lg">
              <p className="text-gray-600 mb-4 md:mb-6 text-xs md:text-sm leading-relaxed">
                {t.review}
              </p>

              <div className="flex items-center">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-3 md:mr-4 flex-shrink-0 object-cover"
                />
                <div>
                  <div className="flex mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className="text-black text-xs md:text-sm"
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="font-bold text-xs md:text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

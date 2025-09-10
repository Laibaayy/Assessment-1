const Services = () => {
  const servicesData = [
    {
      title: "Product Design",
      description:
        "This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com",
      image: "/images/product-design.png",
    },
    {
      title: "Visual Design",
      description:
        "This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com",
      image: "/images/visual-design.png",
    },
    {
      title: "Art Direction",
      description:
        "This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com",
      image: "/images/design.png",
    },
  ];

  return (
    <section className=" py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {servicesData.map((service, index) => (
            <div key={index} className="text-center">
              <div className="w-28 h-28 md:w-28 md:h-28 mx-auto mb-4 md:mb-6 flex items-center justify-center relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

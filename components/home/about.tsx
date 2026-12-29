const About = () => {
  return (
    <section className="pt-40" id="about">
      <div className="w-full px-10 lg:px-0 lg:w-10/12 mx-auto flex flex-col xl:flex-row items-center">
        <figure className="flex xl:w-3/12">
          <img
            src="/home/cover.jpeg"
            alt="Purbafalgunni Paul | Framme Fantassy"
            className="flex w-full max-w-xs mx-auto"
          />
        </figure>

        <div className="xl:w-9/12 xl:px-12 text-white">
          <h2 className="w-10/12 border-b-4 border-primary flex flex-col lg:flex-row lg:items-end text-white pb-4 mt-12 xl:mt-0 mb-8">
            Purbafalgunni Paul
          </h2>

          <div className="mb-4">
            <h4 className="mb-2">My Story</h4>
            <p>
In 2012, I moved to Mumbai to pursue my Master's in Journalism and Mass Communication, alongside a Diploma in Photography. After three years assisting at a major photography studio and learning under several well-known photographers, I founded Framme Fantassy in November 2017. Along the way, my work has received several awards, and I have had the opportunity to work with NGOs as well as ICICI Bank.            </p>
          </div>

          <div>
            <h4 className="mb-2">My Experience</h4>
            <p>
Over the years, I have had the privilege of photographing a wide range of people and events, across many locations and styles. Every assignment asks for something different, and my approach changes with it. What never changes is my commitment to quality and to the craft itself.            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

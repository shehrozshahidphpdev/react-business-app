import Cta from "./components/Cta";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Policy from "./components/Policy";
import ServiceCard from "./components/ServiceCard";
import SocialIcons from "./components/SocialIcons";

const services = [
  { id: 1, icon: '/assets/imgs/service-1.svg', title: 'Equity & Derivatives And Loving The Nature', descripiton: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas quis bibendum lorem. Nullam neque lorem, molestie vel enim in, congue tincidunt leo et, consectetur adipiscing elit. Maece. ' },
  { id: 2, icon: '/assets/imgs/service-2.svg', title: 'Equity & Derivatives', descripiton: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas quis bibendum lorem. Nullam neque lorem, molestie vel enim in, congue tincidunt leo. ' },
  { id: 3, icon: '/assets/imgs/service-3.svg', title: 'Equity & Derivatives', descripiton: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas quis bibendum lorem. Nullam neque lorem, molesLorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas quis bibendum lorem. Nullam neque lorem, molestie vel enitie vel enim in, congue tincidunt leo. ' },
  { id: 4, icon: '/assets/imgs/service-4.svg', title: 'Equity & Derivatives', descripiton: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas quis bibendum lorem. Nullam neque lorem, molestie vel enim in, congue tincidunt leo. ' },
  { id: 5, icon: '/assets/imgs/service-4.svg', title: 'Equity & Derivatives', descripiton: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas quis bibendum lorem. Nullam neque lorem, molestie vel enim in, congue tincidunt leo. ' },
];


function App() {
  return (
    <>
      <Hero />
      <Header />
      <SocialIcons />
      <main>
        <section className="message">
          <div className="wrapper">
            <article className="divider first-divider">
              <span className="message-mini-headline">
                best services
              </span>
              <h2 className="message-headline">
                We ensure the best expertise & Services to our clients
              </h2>
            </article>
            <article className="divider second-divider">
              <p className="message-description">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda, quisquam, culpa, soluta hic aperiam porro ipsum nisi optio necessitatibus commodi dolorum ente voluptatem officiis similique maiores!
              </p>
            </article>
          </div>
        </section>
        <section className="services">
          <div className="wrapper service-grid">
            {services.map((service) => (
              <ServiceCard id={service.id} icon={service.icon} title={service.title} description={service.descripiton} />
            ))}
            <article className="services-highlight">
              <h2 className="services-highlight-headline">Grow more with us</h2>
              <p className="services-highlight-text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas quis bibendum lorem. Nullam neque lorem, molestie vel enim in, congue tincidunt leo.
              </p>
              <a href="" className="btn btn-empty">more services</a>
            </article>
          </div>
        </section>
        <section className="about">
          <div className="wrapper about-wrapper">
            <div className="">
              <img src="/assets/imgs/about.png" alt="about-image" className="about__image" />
            </div>

            <article className="about__content">
              <h4 className="about__eyebrow">trust is everything</h4>
              <p className="about__headline">
                Why Choose Us
              </p>
              <p className="about__description">
                Duis ullamcorper consequat aliquam cursus morbi non vel. Aenean senectus placerat bibendum ac adipiscing lectus. A egestas sagittis neque in. Nunc sollicitudin habitant id ut in lacus.
                <br />
                <br />
                Pellentesque nibh consequat diam augue tristique egestas. Ultrices ac lectus integer placerat viverra blandit senectus ultricies quam.
              </p>
              <ul className="about__features">
                <li className="about__feature"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.5 7.75C15.5 12.0302 12.0302 15.5 7.75 15.5C3.46978 15.5 0 12.0302 0 7.75C0 3.46978 3.46978 0 7.75 0C12.0302 0 15.5 3.46978 15.5 7.75ZM6.85356 11.8536L12.6036 6.10356C12.7988 5.90831 12.7988 5.59172 12.6036 5.39647L11.8965 4.68937C11.7012 4.49409 11.3846 4.49409 11.1893 4.68937L6.5 9.37869L4.31066 7.18934C4.11541 6.99409 3.79881 6.99409 3.60353 7.18934L2.89644 7.89644C2.70119 8.09169 2.70119 8.40828 2.89644 8.60353L6.14644 11.8535C6.34172 12.0488 6.65828 12.0488 6.85356 11.8536Z" fill="#004972" />
                </svg>
                  <span className="about__feature-text">18+ Years of Experience</span></li>
                <li className="about__feature">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.5 7.75C15.5 12.0302 12.0302 15.5 7.75 15.5C3.46978 15.5 0 12.0302 0 7.75C0 3.46978 3.46978 0 7.75 0C12.0302 0 15.5 3.46978 15.5 7.75ZM6.85356 11.8536L12.6036 6.10356C12.7988 5.90831 12.7988 5.59172 12.6036 5.39647L11.8965 4.68937C11.7012 4.49409 11.3846 4.49409 11.1893 4.68937L6.5 9.37869L4.31066 7.18934C4.11541 6.99409 3.79881 6.99409 3.60353 7.18934L2.89644 7.89644C2.70119 8.09169 2.70119 8.40828 2.89644 8.60353L6.14644 11.8535C6.34172 12.0488 6.65828 12.0488 6.85356 11.8536Z" fill="#004972" />
                  </svg>
                  <span className="about__feature-text">18+ Years of Experience</span></li>
                <li className="about__feature">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.5 7.75C15.5 12.0302 12.0302 15.5 7.75 15.5C3.46978 15.5 0 12.0302 0 7.75C0 3.46978 3.46978 0 7.75 0C12.0302 0 15.5 3.46978 15.5 7.75ZM6.85356 11.8536L12.6036 6.10356C12.7988 5.90831 12.7988 5.59172 12.6036 5.39647L11.8965 4.68937C11.7012 4.49409 11.3846 4.49409 11.1893 4.68937L6.5 9.37869L4.31066 7.18934C4.11541 6.99409 3.79881 6.99409 3.60353 7.18934L2.89644 7.89644C2.70119 8.09169 2.70119 8.40828 2.89644 8.60353L6.14644 11.8535C6.34172 12.0488 6.65828 12.0488 6.85356 11.8536Z" fill="#004972" />
                  </svg>

                  <span className="about__feature-text">18+ Years of Experience</span></li>
              </ul>
              <a href="#" className="card__link read-more-btn">read more
                <span className="read-more-icon">
                  <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6.19056 0.937715L6.91198 0.226013C7.21744 -0.0753378 7.71139 -0.0753378 8.01361 0.226013L14.3309 6.455C14.6364 6.75635 14.6364 7.24365 14.3309 7.54179L8.01361 13.774C7.70814 14.0753 7.2142 14.0753 6.91198 13.774L6.19056 13.0623C5.88184 12.7577 5.88834 12.2608 6.20356 11.9627L10.1194 8.28234H0.779913C0.347711 8.28234 0 7.93932 0 7.51294V6.48706C0 6.06068 0.347711 5.71766 0.779913 5.71766H10.1194L6.20356 2.03733C5.88509 1.73918 5.87859 1.24227 6.19056 0.937715Z" fill="#004972" />
                  </svg>
                </span>
              </a>
            </article>
          </div>
        </section>

        <Cta />

        <Policy />

      </main >
      <Footer />

    </>
  );
}

export default App;
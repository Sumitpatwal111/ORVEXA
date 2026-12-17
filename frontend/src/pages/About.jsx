import React from "react";
import { Link } from "react-router-dom";
import "../styles/about.css";

const About = () => {
  return (
    <main className="about">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__copy">
          <span className="about-kicker">A LITTLE ABOUT US</span>
          <h1 id="about-title">Good things for <span>everyday life.</span></h1>
          <p>We believe the things you use every day should make life feel a little easier, more useful, and more enjoyable.</p>
        </div>
      </section>

      <section className="about-story" aria-labelledby="about-story-title">
        <div className="about-story__label"><span>01</span> OUR POINT OF VIEW</div>
        <div className="about-story__content">
          <h2 id="about-story-title">A better kind of everyday.</h2>
          <p>Orvexa is a curated collection of everyday upgrades, chosen to make your routines work a little better. From useful tech to considered home essentials, we look for products that earn their place in your day.</p>
          <p>We believe thoughtful design and practical function belong together. That means useful things, considered details, and finds that feel right at home in modern life.</p>
        </div>
      </section>

      <section className="about-values" aria-label="What matters to us">
        <article className="about-value">
          <span className="about-value__number">01</span>
          <h3>Useful by design</h3>
          <p>Everyday products should solve real needs and feel simple to use.</p>
        </article>
        <article className="about-value">
          <span className="about-value__number">02</span>
          <h3>Chosen with care</h3>
          <p>A considered collection makes it easier to find your next favorite.</p>
        </article>
        <article className="about-value">
          <span className="about-value__number">03</span>
          <h3>Made for your day</h3>
          <p>Good design fits naturally into the way you already live.</p>
        </article>
      </section>

      <section className="about-cta">
        <div>
          <span className="about-kicker">YOUR NEXT EVERYDAY FAVORITE</span>
          <h2>Find something that makes your day.</h2>
        </div>
        <Link to="/shop" className="about-cta__link">Explore the collection <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}

export default About;

export default function App () {
  return (
    <>
      <header>
          <img src="/assets/images/logo.svg" alt="logo" />
        <nav>
          <ul>
            <li><a href="#">Features</a></li>
            <li><a href="#Pricing">Pricing</a></li>
            <li><a href="#Resource">Resource</a></li>
          </ul>
        </nav>
        <div>
          <button>Login</button>
          <button>Sign Up</button>
        </div>
      </header>
      <main>
        <section>
          <h1>More than just shorter links</h1>
          <p>Build your brand’s recognition and get detailed insights on how your links are performing.</p>
          <button>Get Started</button>
          <img src="/assets/images/illustration-working.svg" alt="illustration-working" />
        </section>
        <section>
          <form onSubmit={ e => e.preventDefault() }>
            <input type="text" placeholder="shorten a linkg here..."/>
            <button type="submit">shorten it!</button>
          </form>
        </section>
        <section>
          <h1>Advanced Statistics</h1>
          <p>Track how your links are performing across the web with our advanced statistics dashboard.</p>
        </section>
        <section>
          <ol>
            <li>
              <img src="/assets/icons/icon-brand-recognition.svg" alt="icon-brand" />
              <h2>Brand Recognition</h2>
              <p>Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.</p>
            </li>

            <li>
              <img src="/assets/icons/icon-detailed-records.svg" alt="icon-detailed" />
              <h2>Detailed Records</h2>
              <p>Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.</p>
            </li>

            <li>
              <img src="/assets/icons/icon-fully-customizable.svg" alt="icon-fully" />
              <h2>Fully Customizable</h2>
              <p>Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.</p>
            </li>
          </ol>
        </section>
        <section>
          <h1>Boost your links today</h1>
          <button>Get Started</button>
        </section>
      </main>
      <footer>
        <img src="/assets/images/logo.svg" alt="logo" />
        <ol>
          <li>Features</li>
          <li><a href=""></a>Link Shortening</li>
          <li><a href=""></a>Branded Links</li>
          <li><a href=""></a>Analytics</li>
        </ol>
        <ol>
          <li>Resources</li>
          <li><a href=""></a>Blog</li>
          <li><a href=""></a>Developers</li>
          <li><a href=""></a>Support</li>
        </ol>
        <ol>
          <li>Company</li>
          <li><a href=""></a>About</li>
          <li><a href=""></a>Our Team</li>
          <li><a href=""></a>Careers</li>
          <li><a href=""></a>Contact</li> 
        </ol>
        <div>
          <img src="/assets/icons/icon-facebook.svg" alt="icon-facebook" />
          <img src="/assets/icons/icon-twitter.svg" alt="icon-twitter" />
          <img src="/assets/icons/icon-pinterest.svg" alt="icon-pinterest" />
          <img src="/assets/icons/icon-instagram.svg" alt="icon-instagram" />
        </div>
      </footer>
    </>
  )
} 
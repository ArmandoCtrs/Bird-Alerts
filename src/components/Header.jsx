import Account from './Account'
import origamiLogo from '../assets/origami_black.png'

function Header() {

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="header-link" href="/">
            <img className="header-logo" src={origamiLogo} alt="Bird Alerts logo" />
            <div className="header-copy">
              <h1>Bird Alerts</h1>
              <p>Get notified when your target birds are near you.</p>
            </div>
          </a>
          <div className="header-account">
            <Account />
          </div>
        </div>
      </header>
      <hr></hr>
    </>
  )
}

export default Header
import BeyondHackathon from "../components/NewHomePage/BeyondHackathon"
import DevelopAi from "../components/NewHomePage/DevelopAi"
import Header from "../components/NewHomePage/Header"
import Hero from "../components/NewHomePage/Hero"
import InfoSession from "../components/NewHomePage/InfoSession"


function HomepageNew() {
  return (
    <div>
        <Header/>
        <Hero/>
        <InfoSession/>
        <DevelopAi/>
        <BeyondHackathon/>
    </div>
  )
}

export default HomepageNew
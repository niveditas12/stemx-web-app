import '../../../src/App.css';

import HomeBanner from '../../components/HomeBanner';
import Programs from '../../components/Programs';
import Achievements from '../../components/Achievements';
import RequestDemo from '../../components/RequestDemo';

import Team from '../../components/Team';


const Home = ({ onRequestDemo }) => {
    return (
    <div className="App">
     <HomeBanner onRequestDemo={onRequestDemo} />      <Programs />
     <Achievements />
     <RequestDemo />
     <Team />
    </div>
  );
}

export default Home;  
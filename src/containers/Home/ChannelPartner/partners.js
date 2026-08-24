import '../../../../src/App.css';
import AboutStemx from '../../../components/AboutStemx';
import PartnerBanner from '../../../components/PartnerBanner';
import RequestDemo from '../../../components/RequestDemo';
import TechnologySection from '../../../components/TechnologySection';

const Partners = () => {
  return (
    <div className="App">
      <PartnerBanner />
      <AboutStemx />
      <TechnologySection /> 
      <RequestDemo />
    </div>
  );
}

export default Partners;
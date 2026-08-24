import '../../../src/App.css';
import OnlineProgramBanner from '../../components/OnlineProgramBanner';
import OnlineTechnology from '../../components/OnlineTechnology';
import RequestDemo from '../../components/RequestDemo';
import WhyStemx from '../../components/WhyStemx';

const OnlinePrograms = () => {
  return (
    <div className="App">
      <OnlineProgramBanner />
      <OnlineTechnology />
      <WhyStemx />
      <RequestDemo />
    </div>
  );
}

export default OnlinePrograms;
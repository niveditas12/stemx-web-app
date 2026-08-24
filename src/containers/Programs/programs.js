import '../../../src/App.css';
import ComprehensivePrograms from '../../components/ComprehensivePrograms';
import Ecosystem from '../../components/Ecosystem';
import ProgramBanner from '../../components/ProgramBanner';
import RequestDemo from '../../components/RequestDemo';
import SchoolPrograms from '../../components/SchoolPrograms';
import WhyStemx from '../../components/WhyStemx';
import Workshop from '../../components/Workshop';

const Programs = ({ onRequestDemo }) => { 
  return (
    <div className="App">
      <ProgramBanner onRequestDemo={onRequestDemo} /> 
      <Ecosystem />
      <ComprehensivePrograms />
      <SchoolPrograms />
      <Workshop />
      <WhyStemx />
      <RequestDemo />
    </div>
  );
}

export default Programs;
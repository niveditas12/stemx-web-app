import '../../../src/App.css';
import PointSystem from '../../components/PointSystem';
import RobotBanner from '../../components/RobotBanner';
import WhyParticipate from '../../components/WhyParticipate';

const Robotics = ({ onRequestDemo }) => { 
  return (
    <div className="App">
      <RobotBanner onRequestDemo={onRequestDemo} /> 
      <WhyParticipate />
      <PointSystem />
    </div>
  );
}

export default Robotics;
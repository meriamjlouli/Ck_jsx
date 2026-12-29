import Name from './components/Name.jsx';
import Image from './components/Image.jsx';
import Price from './components/Price.jsx';
import Description from './components/Description.jsx';

const App = () => {
  return (
    <div className="p-10 space-y-4">
      <Name />
      <Image />
      <Price />
      <Description />
    </div>
  )
}

export default App
import './App.css';
import Button from './components/atoms/Button';
import './components/atoms/button.css';
function App() {
  return (
    <>

    <button className='btn btn-primary btn-md'>  Hello  </button>
      <Button  variant='priamry' size='md'> Hello </Button>
      <br/>
      <Button variant='secondary' size='sm' disabled='true'>Hello world</Button>
      <br/>
      <Button variant='destructive' size='sm' > Delete </Button>
    </>
  );
}

export default App;

import logo from './logo.svg';
import './App.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Description  from "./components/description";
import  Image  from "./components/Image" ;
import  Name  from "./components/Name" ;
import Price  from "./components/Price" ;


function App() {
  const yourname =prompt("give your name")
  return (
    <>  
      <Card style={{ width: '18rem' }} className="my-card">
        <Image />
        <Card.Body className="my-body">
          <Card.Title><Name className="justname"/></Card.Title>
          <Card.Text className="helllo">
            <Description classNameme="helllo"/>
          </Card.Text>
          <Card.Text>
            <Price className="prix"/>
          </Card.Text>
          <Button variant="primary" className="btn">Buy Now</Button>
        </Card.Body>
      </Card>
      <h1 className="gives"> hello {yourname ? yourname : ".there !"}</h1>
      


    
    
    
    
    </>
    

  );
}

export default App;


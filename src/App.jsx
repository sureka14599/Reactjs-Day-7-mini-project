import React from 'react';
import ClickCounter from './components/ClickCounter';
import NameForm from './components/NameForm';
import ShowHideParagraph from './components/ShowHideParagraph';
import DisableAfterClick from './components/DisableAfterClick';
import './App.css'; 

function App() {
  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1>React Mini Projects Showcase ⚛️</h1>
      <p>Below are the four mini-projects developed using React Hooks.</p>
      
      <hr style={{ margin: '30px 0' }} />
      <ClickCounter />

      <hr style={{ margin: '30px 0' }} />
      <NameForm />

      <hr style={{ margin: '30px 0' }} />
      <ShowHideParagraph />

      <hr style={{ margin: '30px 0' }} />
      <DisableAfterClick />
    </div>
  );
}

export default App;
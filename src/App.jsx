import React, { useState } from 'react';
import Window from './components/Window';
import Shortcuts from './components/Shortcuts';

function App() {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="classic_wrap_page">
      <div className="classic_wrap_page_bg"></div>
      <div className="app_bar">
        <ul role="menu-bar">
          <li role="menu-item" tabindex="0" aria-haspopup="true">
            File
            <ul role="menu">
              <li role="menu-item"><a href="#menu">Action</a></li>
              <li role="menu-item"><a href="#menu">Another Action</a></li>
              <li role="menu-item" class="divider"><a href="#menu">Something else here</a></li>
              <li role="menu-item"><a href="https://twitter.com/sakofchit">sakun's twitter</a></li>
            </ul>
          </li>
          <li role="menu-item" tabindex="0" aria-haspopup="true">
            Edit
            <ul role="menu">
              <li role="menu-item"><a href="#menu">Action</a></li>
              <li role="menu-item"><a href="#menu">Another Action</a></li>
              <li role="menu-item" class="divider"><a href="#menu">Something else here</a></li>
              <li role="menu-item"><a href="https://sakun.co">sakun's projects</a></li>
            </ul>
          </li>
          <li role="menu-item" tabindex="0" aria-haspopup="true">
            View
            <ul role="menu">
              <li role="menu-item"><a href="#menu">Action</a></li>
              <li role="menu-item"><a href="#menu">Another Action</a></li>
              <li role="menu-item"><a href="#menu">Something else here</a></li>
            </ul>
          </li>
          <li role="menu-item" tabindex="0" aria-haspopup="true">
            Special
            <ul role="menu">
              <li role="menu-item"><a href="#menu">You</a></li>
              <li role="menu-item"><a href="#menu">Get the</a></li>
              <li role="menu-item"><a href="#menu">Idea</a></li>
            </ul>
          </li>
        </ul>
      </div>
      <div className="classic_main-content">
        <div className="classic_inner-content">
          {/*<div class="window">
            <div class="title-bar">
              <button aria-label="Close" class="close"></button>
              <h1 class="title">Window With Stuff</h1>
              <button aria-label="Resize" class="resize"></button>
            </div>
            <div class="separator"></div>

            <div class="window-pane">
              Woo I got stuff in me!
            </div>
          </div>*/}
          <Shortcuts onAboutClick={() => setIsOpen(true)} />
          <Window isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </div>
      </div>
    </div>
     
    
  );
}

export default App;

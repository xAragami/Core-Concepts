import { useState } from "react";

import Section from "./Section.jsx";
import { EXAMPLES } from "../data.js";
import TabButton from "./TabButton.jsx";
import Tabs from "../Tabs";

export default function Examples() {
      const [ selectedTopic, setSelectedTopic ] = useState('components');

  function handleSelect(selectedButton) {
    setSelectedTopic(selectedButton);
  };

    return (
        <Section title="Examples" id="examples">
          <Tabs 
            buttonsContainer="menu"
            buttons={
              <>
              <TabButton isSelected={selectedTopic === 'components'} onClick={() => handleSelect('components')}>Components</TabButton>
              <TabButton isSelected={selectedTopic === 'jsx'} onClick={() => handleSelect('jsx')}>JSX</TabButton>
              <TabButton isSelected={selectedTopic === 'props'} onClick={() => handleSelect('props')}>Props</TabButton>
              <TabButton isSelected={selectedTopic === 'state'} onClick={() => handleSelect('state')}>State</TabButton>
              </>
            
            }>
          </Tabs>
           <div id="tab-content">
              <h3>{EXAMPLES[selectedTopic].title}</h3>
              <p>{EXAMPLES[selectedTopic].description}</p>
              <pre>
                <code>{EXAMPLES[selectedTopic].code}</code>
              </pre>
           </div>
        </Section>
    )
};

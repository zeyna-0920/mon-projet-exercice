import React from 'react'; // suffit

interface GreetingProps {
  name: string;
}

const Greeting = ({ name }: GreetingProps) => {
  return <div>Bonjour, {name} !</div>;
};

export default Greeting;
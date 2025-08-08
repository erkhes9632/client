const GreetingComponent = (props) => {
  console.log(props);
  const name = props.name;
  return (
    <div>
      HELLOOOOOOO, {name} {name}!!!!
    </div>
  );
};

export default GreetingComponent;

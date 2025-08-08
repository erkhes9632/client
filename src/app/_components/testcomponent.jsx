const Test = (props) => {
  console.log(props);
  const a = props.num;
  const b = props.word;
  return (
    <div>
      test component {a} {b}
    </div>
  );
};

export default Test;

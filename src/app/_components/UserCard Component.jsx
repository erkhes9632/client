const UserCardComponent = (props) => {
  console.log(props);
  const a = props.customer.name;
  const b = props.customer.age;
  const c = props.customer.email;
  const d = props.customer.imgUrl;
  return (
    <div>
      <p>Name : {a}</p>
      <p>Age : {b}</p>
      <p>email : {c}</p>
      <p>imgUrl : {d}</p>
    </div>
  );
};

export default UserCardComponent;

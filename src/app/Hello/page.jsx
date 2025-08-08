import Test from "../_components/testcomponent";

export default function Home() {
  return (
    <div>
      <div>Hello All !!!!!!!</div>
      <Test num={555} word="Hello!!! World" />
      <Test num={777} word="Hello!!! World" />
      <Test num={588855} word="Hello!!! World" />
    </div>
  );
}

{
  /* <div id="parent">
    <div id="child">
        <h1>"i am shubham"</h1>
        <h2>"i am bhim"</h2>
    </div>
</div> */
}
const heading = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "i am shubham"),
    React.createElement("h2", {}, "i am bhim")
  ])
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

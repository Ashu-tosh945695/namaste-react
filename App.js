
  // const heading = React.createElement("h1",{id:"heading"},"Hello world by react"); 
  // const root = ReactDOM.createRoot(document.getElementById("root"));
  // root.render(heading);

const parent = React.createElement("div",{id: "parent"},
   React.createElement("div",{},[
    React.createElement("h1",{},"i am in h1 tag"),
     React.createElement("h1",{},"i am in h1 tag")
   ])
);

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);










 const heading=React.createElement("h1",{
    id:"heading"
 },"hi bala");

const nexted=React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},
        React.createElement("h1",{id:"heading"},"hi bro"))
)

        const root=ReactDOM.createRoot(document.getElementById("rot"));
        // root.render(heading)
        root.render(nexted);
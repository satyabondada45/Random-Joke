import {useState,useEffect} from "react";

function App(){

    const [joke,setJoke] = useState({});

    async function getJoke(){

        const response = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        const data = await response.json();

        setJoke(data);
    }

    useEffect(()=>{
        getJoke();
    },[]);

    return(
        <div>

            <h1>RANDOM JOKE APP</h1>

            <h2 id="joke">
                <i>{joke.setup}</i>
            </h2>

            <h2 id="punchline">
                <i>{joke.punchline}</i>
            </h2>

            <button id="btn" onClick={getJoke}>
                New Joke
            </button>

        </div>
    )
}

export default App;
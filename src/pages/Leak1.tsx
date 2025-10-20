import code from '../assets/leak1/code.png';
import heap from '../assets/leak1/heap.png';

export const Leak1 = () => {

    const declareGlobalVar = () => {
        leakyVariable = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";
    }

    return (
        <>
            <h1>Global variable</h1>
            <p>In JavaScript, if you assign a value to a variable without explicitly declaring it using var, let, or const within a function, JavaScript automatically declares that variable in the global scope (which, in a browser environment, is typically the window object). This is called an accidental global variable.</p>
            <h4>Why it Causes Memory Leaks</h4>
            <p>Long Lifespan: Global variables persist throughout the lifetime of the web page (or until explicitly deleted). Unlike local variables within functions that are automatically garbage collected when the function finishes executing, global variables remain in memory, consuming resources.</p>
            <div>
                <button className="btn-red" onClick={declareGlobalVar}>Declare new global variable</button>
            </div>

            <h4>Code:</h4>
            <img src={code} alt="code" className="w-auto max-w-[800px]" />
            <p>After clicking on button <span className="font-bold">"Declare new global variable"</span> ~20 times:</p>
            <img src={heap} alt="heap" className="max-w-[800px]" />
        </>
    )
}
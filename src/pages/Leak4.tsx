import code from '../assets/leak4/code.png';

export const Leak4 = () => {

    return (
    <>
        <h1>Closures</h1>
        <p>A memory leak occurs when your application retains memory that it no longer needs. In the context of closures, this happens when a closure captures variables or objects from its surrounding scope, and the closure itself is then kept alive for longer than necessary. The captured variables/objects, along with the closure, remain in memory, even though they might no longer be needed by the application.</p>
        <h4>Key Factors Contributing to Memory Leaks with Closures:</h4>
        <ol>
            <li><b>Capturing Large Objects or Data:</b> If a closure captures a large object or a significant amount of data from its surrounding scope, keeping the closure alive will also keep that object/data in memory.</li>
            <li><b>Long-Lived Closures:</b> If a closure is stored in a global variable, attached as an event listener, or used in a setInterval/setTimeout callback without being properly cleaned up, it can persist for a long time, preventing the captured data from being garbage collected.</li>
        </ol>
        <h4>Code:</h4>
        <img src={code} alt="code" className="max-w-[800px]" />
    </>
    )
}
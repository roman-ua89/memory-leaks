import code from '../assets/leak5/code.png';

export const Leak5 = () => {

    return (
    <>
        <h1>Detached DOM Elements</h1>
        <p>A detached DOM element memory leak occurs when you remove a DOM element from the live DOM (the document), but JavaScript code continues to hold a reference to that element in memory. Because the element is still referenced by JavaScript, the browser's garbage collector cannot free the memory it occupies, leading to a memory leak.</p>
        <h4>Common Causes:</h4>
        <ul>
            <li>Storing detached DOM elements in arrays or objects.</li>
            <li>Closures capturing detached DOM elements.</li>
            <li>Event listeners still attached to detached DOM elements.</li>
            <li>Using detached DOM elements in calculations without releasing references.</li>
        </ul>
        <h4>Code</h4>
        <img src={code} alt="code" className="max-w-[800px]" />
    </>
    )
}
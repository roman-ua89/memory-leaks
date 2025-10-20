import {useEffect} from "react";
import code1 from '../assets/leak2/code1.png';
import code2 from '../assets/leak2/code2.png';
import result1 from '../assets/leak2/result1.png';
import result2 from '../assets/leak2/result2.png';

export const Leak2 = () => {

    const handleScroll = () => {
        const str = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";
        console.log('Scrolled!' + str);
    }

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);

        // Missing:  Remove event listener when component unmounts!
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
    <>
        <h1>Callbacks (event listeners)</h1>
        <p>When you add an event listener using addEventListener directly to a DOM element (or window or document) within a React component, and you don't remove that listener when the component unmounts, you create a memory leak.</p>
        <h4>Why it Causes Memory Leaks</h4>
        <ol>
            <li><b>Component Unmounting:</b> When a React component is no longer needed (e.g., it's removed from the DOM, or its parent component is re-rendered), it goes through an unmounting process. During unmounting, React typically cleans up resources associated with the component.</li>
            <li><b>Event Listener Lingering:</b> If you've added an event listener using addEventListener outside of React's controlled mechanisms (like using React's onClick prop), that event listener continues to exist even after the component has unmounted.  The browser still holds a reference to your component's callback function.</li>
            <li><b>Component Instance Retention:</b> The callback function you passed to addEventListener likely references the component instance (e.g., using this or accessing state variables). Because the browser is holding onto the callback function, it indirectly holds onto the component instance itself.  This prevents the garbage collector from reclaiming the memory used by the component.</li>
            <li><b>Repeated Mounting/Unmounting:</b> If the component is repeatedly mounted and unmounted (e.g., in a route change, a conditional rendering scenario, or inside a list), each mount will add a new event listener. The old event listeners will still be active and pointing to component instances that are no longer in the DOM. This quickly compounds the memory leak.</li>
        </ol>

        <h4>Code (with memory leak):</h4>
        <img src={code1} alt="code1" className="max-w-[700px]" />
        <p>After switching 10 times between another page:</p>
        <img src={result1} alt="result1" className="max-w-[700px]" />

        <h4>Code (without memory leak):</h4>
        <img src={code2} alt="code2" className="max-w-[700px]" />
        <p>After switching 10 times between another page:</p>
        <img src={result2} alt="result2" className="max-w-[700px]" />
    </>
    )
}